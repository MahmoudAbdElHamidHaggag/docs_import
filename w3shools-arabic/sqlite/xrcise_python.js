qobjects = [
  {
    draganddroptext: "<code>con = sqlite3.___(\"northwind.db\")<br>cur = con.___()<br>cur.execute(\"DELETE FROM Shippers\")<br>con.___()</code>",
    draganddropquestion: "Drag and drop the correct parts to connect to the database, run a statement, and save the change:",
    options: [
      "<code>commit</code>",
      "<code>cursor</code>",
      "<code>open</code>",
      "<code>connect</code>",
      "<code>close</code>",
      "<code>fetchall</code>",
      "<code>save</code>"
    ],
    correct: [3, 1, 0]
  },
  {
    question: "Which method saves the changes to the database in Python?",
    options: [
      "con.save()",
      "con.commit()",
      "cur.fetchall()"
    ],
    correct: 1
  },
  {
    question: "What do you write in the SQL for a value that comes from a variable?",
    options: [
      "?",
      "%",
      "{value}"
    ],
    correct: 0
  }
]
