importScripts("sqljs_inline.js", "w3sqlite_functions.js");

var db = null;
var sqlReady = initSqlJs();

function openDb(SQL, buffer) {
  if (db) { db.close(); }
  db = buffer ? new SQL.Database(new Uint8Array(buffer)) : new SQL.Database();
  w3SqliteFunctions.register(db);
}

self.onmessage = function (event) {
  var d = event.data;
  sqlReady.then(function (SQL) {
    var bytes;
    if (d.action === "open") {
      openDb(SQL, d.buffer);
      postMessage({id: d.id, ready: true});
      return;
    }
    if (!db) { openDb(SQL); }
    if (d.action === "exec") {
      postMessage({id: d.id, results: db.exec(d.sql)});
      return;
    }
    if (d.action === "export") {
      bytes = db["export"]();
      w3SqliteFunctions.register(db);
      postMessage({id: d.id, buffer: bytes}, [bytes.buffer]);
      return;
    }
    throw new Error("Invalid action: " + d.action);
  }).catch(function (err) {
    postMessage({id: d.id, error: err.message});
  });
};
