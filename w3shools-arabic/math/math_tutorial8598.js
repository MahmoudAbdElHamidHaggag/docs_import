(function boot(root) {
  "use strict";

  if (!root) {
    var waits = document.querySelectorAll(".lv-wait");
    for (var w = 0; w < waits.length; w++) {
      wake(waits[w]);
    }
    var panels = document.querySelectorAll(".lv-inline[data-ids]");
    for (var q = 0; q < panels.length; q++) {
      boot(panels[q]);
    }
    var figs = document.querySelectorAll(".lv-anim-figure");
    var deck = document.getElementById("lv-slides");
    for (var g = 0; g < figs.length; g++) {
      if (!deck || !deck.contains(figs[g])) {
        stepper(figs[g]);
      }
    }
    var layouts = document.querySelectorAll("[data-ld-layout]");
    var showLayout = function () {
      var line = (" " + document.documentElement.className + " ").indexOf(" lv-oneline ") >= 0;
      for (var b = 0; b < layouts.length; b++) {
        layouts[b].setAttribute("aria-pressed", String((layouts[b].getAttribute("data-ld-layout") === "line") === line));
      }
    };
    var pickLayout = function () {
      var line = this.getAttribute("data-ld-layout") === "line";
      var cls = document.documentElement.className.replace(/(^|\s)lv-oneline(?=\s|$)/g, "");
      document.documentElement.className = line ? cls + " lv-oneline" : cls;
      try {
        localStorage.setItem("w3s-math-ld", line ? "line" : "bracket");
      } catch (e) {}
      showLayout();
      var ev = document.createEvent("Event");
      ev.initEvent("lv-ld-layout", false, false);
      document.dispatchEvent(ev);
    };
    showLayout();
    for (var lb = 0; lb < layouts.length; lb++) {
      layouts[lb].addEventListener("click", pickLayout);
    }
    fetchNums();
    window.addEventListener("resize", fetchNums);
    window.addEventListener("load", fetchNums);
    var parts = document.querySelectorAll(".lv-theory-part, .lv-home-anim, .lv-anim-unit");
    var auto = true;
    for (var r = 0; r < parts.length; r++) {
      if ((!deck || !deck.contains(parts[r])) && replay(parts[r], auto)) {
        auto = false;
      }
    }
  }

  function fetchNums() {
    var movers = document.querySelectorAll("[data-fetch]");
    for (var i = 0; i < movers.length; i++) {
      var g = movers[i];
      var src = null;
      for (var up = g.parentNode; up && up.querySelector && !src; up = up.parentNode) {
        src = up.querySelector('[data-fetch-src="' + g.getAttribute("data-fetch") + '"]');
      }
      var svg = g.ownerSVGElement;
      var t = g.querySelector("text");
      var vb = svg && svg.viewBox ? svg.viewBox.baseVal : null;
      if (!src || !t || !vb || !vb.width) {
        continue;
      }
      var box = svg.getBoundingClientRect();
      var scale = box.width / vb.width;
      var s = src.getBoundingClientRect();
      var bb = t.getBBox();
      if (!scale || !s.width) {
        continue;
      }
      g.style.setProperty("--dx", ((s.left + s.width / 2 - box.left) / scale + vb.x - bb.x - bb.width / 2 - +(g.getAttribute("data-fetch-x") || 0)).toFixed(1) + "px");
      g.style.setProperty("--dy", ((s.top + s.height / 2 - box.top) / scale + vb.y - bb.y - bb.height / 2).toFixed(1) + "px");
    }
  }

  function T(text) {
    return text;
  }

  function F(text) {
    var args = arguments;
    return T(text).replace(/\{(\d)\}/g, function (m, i) {
      return args[+i + 1];
    });
  }

  function DEC(value) {
    return String(value).replace("-", "\u2212");
  }

  var DIVIDE = "\u00f7";

  var STORE = "w3s-levelup";
  var COUNT = 8;
  var PER_LEVEL = 2;
  var PASS = 0.6;
  var GEMS = 7;
  var PRAISE = [T("Correct!"), T("Good job!"), T("Great!"), T("Well done!")];
  var SIGN_LABELS = { ">": T("greater than"), "=": T("equal to"), "<": T("less than") };
  var SIGN_HTML = { ">": "&gt;", "=": "=", "<": "&lt;" };

  var PRE = root ? root.getAttribute("data-ids") : "lv";

  function byId(id) {
    return document.getElementById(PRE + id.slice(2));
  }

  function firstPhase(list) {
    var t0 = Infinity;
    var i;
    for (i = 0; i < list.length; i++) {
      t0 = Math.min(t0, list[i].effect.getTiming().delay);
    }
    var end = t0;
    for (i = 0; i < list.length; i++) {
      var d = list[i].effect.getTiming().delay;
      if (d <= t0 + 350) {
        end = Math.max(end, d);
      }
    }
    return (end + 1) / 1000;
  }

  function replay(part, auto) {
    if (!part.getAnimations || part.querySelector(".lv-anim-steps, .lv-anim-unit, .lv-theory-part")) {
      return false;
    }
    var anims = part.getAnimations({ subtree: true });
    if (!anims.length) {
      return false;
    }
    function target() {
      return part.querySelector(".lv-calc-figure, .lv-gt-figure, .lv-show-row") || part.querySelector(".lv-merge, .math-bond, .lv-hub, .lv-col, .lv-scale, .lv-t-line");
    }
    var base = "lv-replay-row" + (target() ? " is-center" : "");
    var row = document.createElement("div");
    var say = part.querySelector("[data-stops]");
    var stillEl = part.hasAttribute("data-still") ? part : part.querySelector("[data-still]");
    var still = !!stillEl || !auto;
    var atEl = part.hasAttribute("data-still-at") ? part : part.querySelector("[data-still-at]");
    var stillText = (stillEl && stillEl.getAttribute("data-still")) || "Play";
    row.className = base + " is-waiting";
    row.innerHTML = '<button type="button" class="lv-replay"><svg width="20" height="20" aria-hidden="true" focusable="false"><use xlink:href="#lv-i-' + (still ? "play" : "replay") + '"></use></svg><span>' + T(still ? stillText : "Play again") + "</span></button>" + (say ? '<button type="button" class="lv-replay"><svg width="20" height="20" aria-hidden="true" focusable="false"><use xlink:href="#lv-i-step"></use></svg><span>' + T("Play step-by-step") + "</span></button>" : "");
    var blocks = part.querySelectorAll(".lv-t-block");
    var last = blocks[blocks.length - 1];
    for (var k = blocks.length - 1; k >= 0; k--) {
      if (blocks[k].getAnimations({ subtree: true }).length) {
        last = blocks[k];
        break;
      }
    }
    if (last && last.parentNode === part) {
      part.insertBefore(row, last.nextSibling);
    } else {
      part.appendChild(row);
    }
    function fit() {
      var pic = target();
      if (pic) {
        var pr = pic.getBoundingClientRect();
        var box = part.getBoundingClientRect();
        var need = 0;
        for (var b = 0; b < row.children.length; b++) {
          need += row.children[b].offsetWidth + (b ? 8 : 0);
        }
        var w = Math.min(Math.max(pr.width, need + 1), box.width);
        row.style.width = w + "px";
        row.style.marginLeft = Math.max(0, Math.min(pr.left - box.left - (w - pr.width) / 2, box.width - w)) + "px";
      }
    }
    fit();
    window.addEventListener("resize", fit);
    var left = anims.length;
    function done() {
      left--;
      if (!left) {
        row.className = base;
      }
    }
    for (var i = 0; i < anims.length; i++) {
      anims[i].finished.then(done, done);
    }
    var from = atEl ? +atEl.getAttribute("data-still-at") : stillEl ? 0 : firstPhase(anims);
    var total = 0;
    for (var e = 0; e < anims.length; e++) {
      var stop = anims[e].effect.getComputedTiming().endTime;
      if (isFinite(stop)) {
        total = Math.max(total, stop / 1000);
      }
    }
    var waiting = still;
    if (still) {
      hold(from);
      row.className = base;
    }
    var playBtn = row.children[0];
    var stepBtn = row.children[1];
    var stops = say ? say.getAttribute("data-stops").split(",") : [];
    var stepAt = -1;
    var timer = 0;
    function fresh() {
      clearTimeout(timer);
      timer = 0;
      var kids = [].slice.call(part.children);
      for (var k = 0; k < kids.length; k++) {
        if (kids[k] !== row) {
          part.replaceChild(kids[k].cloneNode(true), kids[k]);
        }
      }
    }
    function playLabel(text) {
      playBtn.firstChild.firstChild.setAttributeNS("http://www.w3.org/1999/xlink", "href", "#lv-i-replay");
      playBtn.lastChild.textContent = T(text);
      fit();
    }
    function stepMode(on) {
      playLabel(on ? "Replay step" : "Play again");
      stepBtn.lastChild.textContent = T(on ? "Next step" : "Play step-by-step");
      fit();
    }
    function hold(t) {
      var list = part.getAnimations({ subtree: true });
      for (var i = 0; i < list.length; i++) {
        list[i].pause();
        var end = list[i].effect.getComputedTiming().endTime;
        list[i].currentTime = list[i].effect.getTiming().delay < t * 1000 ? (isFinite(end) ? end : 0) : t * 1000;
      }
    }
    function run(from, to, then) {
      hold(from);
      var list = part.getAnimations({ subtree: true });
      for (var i = 0; i < list.length; i++) {
        if (list[i].effect.getTiming().delay >= from * 1000) {
          list[i].play();
        }
      }
      timer = setTimeout(function () {
        timer = 0;
        hold(to);
        then();
      }, (to - from) * 1000);
    }
    playBtn.addEventListener("click", function () {
      if (timer) {
        return;
      }
      if (stepAt > 0) {
        fresh();
        run(stepAt > 1 ? +stops[stepAt - 2] : Math.min(from, +stops[0]), +stops[stepAt - 1], function () {});
        return;
      }
      if (!waiting) {
        fresh();
      }
      waiting = false;
      run(from, total, function () {});
      if (still) {
        playLabel("Play again");
      }
    });
    if (stepBtn) {
      stepBtn.addEventListener("click", function () {
        if (timer) {
          return;
        }
        if (stepAt < 0) {
          if (!waiting) {
            fresh();
          }
          waiting = false;
          stepAt = 0;
        }
        run(stepAt ? +stops[stepAt - 1] : Math.min(from, +stops[0]), +stops[stepAt], function () {
          stepAt++;
          if (stepAt >= stops.length) {
            stepAt = -1;
          }
          stepMode(stepAt > 0);
        });
      });
    }
    return true;
  }

  function stepper(fig) {
    var text = fig.querySelector(".lv-anim-text");
    var list = fig.querySelector(".lv-anim-steps");
    if (!text || !list) {
      return;
    }
    var buttons = list.querySelectorAll("button");
    var base = fig.className + " lv-anim";
    function run(n) {
      var cls = base;
      for (var i = 1; i < n; i++) {
        cls += " is-d" + i;
      }
      fig.className = cls;
      void fig.offsetWidth;
      fig.className = cls + " is-s" + n;
      text.textContent = buttons[n - 1].getAttribute("data-text");
      for (var k = 0; k < buttons.length; k++) {
        if (k === n - 1) {
          buttons[k].setAttribute("aria-current", "step");
        } else {
          buttons[k].removeAttribute("aria-current");
        }
      }
    }
    list.addEventListener("click", function (e) {
      var node = e.target;
      while (node && node !== list && !(node.getAttribute && node.getAttribute("data-step"))) {
        node = node.parentNode;
      }
      if (node && node !== list) {
        run(+node.getAttribute("data-step"));
      }
    });
    fig.className = base;
    text.textContent = list.getAttribute("data-intro") || "";
    list.hidden = false;
  }

  function wake(node) {
    function go() {
      node.className = node.className.replace(/(^|\s)lv-wait(?=\s|$)/, "");
    }
    if (typeof IntersectionObserver === "undefined") {
      go();
      return;
    }
    var watch = new IntersectionObserver(function (entries) {
      if (entries[0].intersectionRatio > 0) {
        watch.disconnect();
        go();
      }
    }, { threshold: 0.6 });
    watch.observe(node);
  }

  var el = {
    strip: byId("lv-strip"),
    label: byId("lv-current"),
    prev: byId("lv-prev"),
    next: byId("lv-next"),
    check: byId("lv-check"),
    player: byId("lv-player"),
    close: byId("lv-close"),
    bar: byId("lv-bar"),
    fill: byId("lv-bar-fill"),
    seconds: byId("lv-seconds"),
    prompt: byId("lv-play-h"),
    help: byId("lv-help"),
    helpBox: byId("lv-help-box"),
    helpTip: byId("lv-help-tip"),
    board: byId("lv-board"),
    foot: byId("lv-foot"),
    footMsg: byId("lv-foot-msg"),
    go: byId("lv-go"),
    back: byId("lv-back"),
    live: byId("lv-live"),
    slides: byId("lv-slides"),
    best: byId("lv-best"),
    bestN: byId("lv-best-n"),
    reset: byId("lv-reset"),
    dots: byId("lv-dots")
  };
  var INLINE = !el.strip && !!el.player && el.player.hasAttribute("data-mode");
  if (!el.player || !(INLINE || (el.strip && el.label && el.prev && el.next))) {
    return;
  }
  var host = INLINE ? el.player : el.strip;
  if (INLINE) {
    if (document.querySelectorAll(".lv-inline[data-mode]").length === 1) {
      boot.last = el.player;
    }
    el.player.addEventListener("click", function () {
      boot.last = el.player;
    });
    el.player.addEventListener("focusin", function () {
      boot.last = el.player;
    });
  }
  var TOPIC = host.getAttribute("data-topic") || "compare";
  var LADDER = INLINE && el.player.getAttribute("data-ladder") ? JSON.parse(el.player.getAttribute("data-ladder")) : null;
  var mixClass = "";
  var cards = INLINE ? [] : [].slice.call(el.strip.querySelectorAll(".lv-step"));
  var LEVELS = INLINE ? +el.player.getAttribute("data-levels") : cards.length - 1;
  var dots = el.dots ? [].slice.call(el.dots.children) : [];
  var reduced = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  var smooth = "scrollBehavior" in document.documentElement.style && !reduced;
  var current = INLINE ? 0 : Math.max(0, cards.indexOf(el.strip.querySelector(".is-current")));
  var engaged = false;
  var play = null;
  var run = 0;
  var clock = 0;
  var live = false;
  var limit = 10000;

  function middle(i) {
    var item = cards[i].parentNode;
    return item.offsetLeft + item.offsetWidth / 2;
  }

  function nearest() {
    var center = el.strip.scrollLeft + el.strip.clientWidth / 2;
    var best = 0;
    for (var i = 1; i < cards.length; i++) {
      if (Math.abs(middle(i) - center) < Math.abs(middle(best) - center)) {
        best = i;
      }
    }
    return best;
  }

  function show(i) {
    cards[current].className = cards[current].className.replace(" is-current", "");
    cards[current].parentNode.className = "lv-strip-item";
    if (dots[current]) {
      dots[current].className = "";
    }
    current = i;
    cards[i].className += " is-current";
    cards[i].parentNode.className = "lv-strip-item is-here";
    if (dots[i]) {
      dots[i].className = "is-on";
    }
    el.label.textContent = F("Level {0}", i);
    el.prev.disabled = i === 0;
    el.next.disabled = i === LEVELS;
    setPage(i);
  }

  function setPage(i) {
    var page = cards[i].getAttribute("data-page") || el.strip.getAttribute("data-entry");
    var name = cards[i].getAttribute("data-name");
    document.title = (name ? name + " - " : "") + el.strip.getAttribute("data-name") + " | W3Schools.com";
    if (page && window.history && history.replaceState && location.pathname.split("/").pop() !== page) {
      try {
        history.replaceState(null, "", page);
      } catch (e) {}
    }
    var links = document.querySelectorAll("#sidenav a");
    for (var k = 0; k < links.length; k++) {
      var on = links[k].getAttribute("href") === page;
      var rest = links[k].className.replace(/(^|\s)active(?=\s|$)/g, "").replace(/^\s+/, "");
      links[k].className = on ? (rest ? rest + " active" : "active") : rest;
    }
  }

  function go(i) {
    var left = middle(i) - el.strip.clientWidth / 2;
    if (smooth) {
      el.strip.scrollTo({ left: left, behavior: "smooth" });
    } else {
      el.strip.scrollLeft = left;
    }
  }

  function jump(i) {
    el.strip.scrollLeft = middle(i) - el.strip.clientWidth / 2;
    show(i);
  }

  function readStore() {
    try {
      return JSON.parse(window.localStorage.getItem(STORE) || "{}") || {};
    } catch (e) {
      return {};
    }
  }

  function writeStore(data) {
    try {
      window.localStorage.setItem(STORE, JSON.stringify(data));
    } catch (e) {
      return;
    }
  }

  function loadLevel() {
    var n = +readStore()[TOPIC];
    return n >= 1 && n <= LEVELS ? n : 0;
  }

  function saveLevel(n) {
    var data = readStore();
    data[TOPIC] = n;
    writeStore(data);
  }

  function loadBest() {
    var n = +readStore()[TOPIC + "Best"];
    return n >= 1 ? n : 0;
  }

  function saveBest(n) {
    var data = readStore();
    data[TOPIC + "Best"] = n;
    writeStore(data);
  }

  function showBest() {
    var n = loadBest();
    if (el.best) {
      el.best.hidden = !n;
      el.bestN.textContent = F("Level {0}", n);
    }
    if (el.reset) {
      el.reset.hidden = !(n || doneLevels().length || loadLevel() > 1);
    }
  }

  function startOver() {
    var name = el.strip.getAttribute("data-name") || "this topic";
    if (!window.confirm("Start " + name + " over? Your checks and your best level in " + name + " will be removed.")) {
      return;
    }
    var data = readStore();
    delete data[TOPIC];
    delete data[TOPIC + "Done"];
    delete data[TOPIC + "Best"];
    writeStore(data);
    for (var i = 0; i < cards.length; i++) {
      cards[i].className = cards[i].className.replace(/ is-done| is-new/g, "");
    }
    showBest();
    jump(1);
    if (el.check) {
      el.check.focus();
    }
  }

  function doneLevels() {
    var list = readStore()[TOPIC + "Done"];
    return list && list.length ? list : [];
  }

  function saveDone(level) {
    var data = readStore();
    var list = data[TOPIC + "Done"] || [];
    if (list.indexOf(level) < 0) {
      list.push(level);
    }
    data[TOPIC + "Done"] = list;
    writeStore(data);
  }

  function saveDoneUpTo(n) {
    var data = readStore();
    var list = data[TOPIC + "Done"] || [];
    var added = [];
    for (var k = 1; k <= n; k++) {
      if (list.indexOf(k) < 0) {
        list.push(k);
        added.push(k);
      }
    }
    data[TOPIC + "Done"] = list;
    writeStore(data);
    return added;
  }

  function markDone(level, pop) {
    var card = cards[level];
    if (card && card.className.indexOf(" is-done") < 0) {
      card.className += " is-done" + (pop ? " is-new" : "");
    }
  }

  function levelData(level, name) {
    return (INLINE ? el.player : cards[level]).getAttribute(name);
  }

  function rand(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  function pick(list) {
    return list[rand(0, list.length - 1)];
  }

  function other(a, min, max) {
    var b = rand(min, max - 1);
    return b >= a ? b + 1 : b;
  }

  function near(value, min) {
    return Math.max(min, value + pick([-2, -1, 1, 2]));
  }

  function pile(n, count) {
    return { pile: n, count: !!count };
  }

  function num(n) {
    return { num: n };
  }

  function expr(a, op, b) {
    return { a: a, op: op, b: b };
  }

  function frac(n, d) {
    return { n: n, d: d };
  }

  function makeFor(topic, level) {
    return topic === "add" ? makeAdd(level) : topic === "subtract" ? makeSubtract(level) : topic === "multiply" ? makeMultiply(level) : topic === "divide" ? makeDivide(level) : topic === "fractions" ? makeFractions(level) : topic === "algebra" ? makeAlgebra(level) : topic === "geometry" ? makeGeometry(level) : topic === "factors" ? makeFactors(level) : topic === "decimals" ? makeDecimals(level) : topic === "percentages" ? makePercentages(level) : topic === "patterns" ? makePatterns(level) : makeCompare(level);
  }

  function makeTask(level) {
    if (!LADDER) {
      return makeFor(TOPIC, level);
    }
    var items = LADDER[level - 1];
    var item = items[rand(0, items.length - 1)];
    for (var i = 0; i < 10 && play && play.task && play.task.from && play.task.from.t === item.t; i++) {
      item = items[rand(0, items.length - 1)];
    }
    var task = makeFor(item.t, item.l);
    task.from = item;
    return task;
  }

  function eqTerms(values, withPiles, op) {
    var terms = [];
    for (var i = 0; i < values.length; i++) {
      if (i > 0) {
        terms.push({ op: i === values.length - 1 ? "=" : op || "+" });
      }
      terms.push(values[i] === "?" ? { box: true } : { n: values[i], pile: !!withPiles });
    }
    return terms;
  }

  function numTask(prompt, values, answer, withPiles, op) {
    return { kind: "number", prompt: prompt, layout: "eq", terms: eqTerms(values, withPiles, op), answer: answer };
  }

  function tenths(t) {
    return DEC((t / 10).toFixed(1));
  }

  function hubTask(count) {
    var parts;
    var total;
    do {
      parts = [];
      total = 0;
      for (var i = 0; i < count; i++) {
        parts.push(rand(1, count === 3 ? 9 : 7));
        total += parts[i];
      }
    } while (total < 10 || total > 20);
    return { kind: "number", prompt: "What number is missing?", layout: "hub", parts: parts, whole: total, answer: total };
  }

  function countCarries(a, b) {
    var carry = 0;
    var count = 0;
    while (a > 0 || b > 0) {
      carry = a % 10 + b % 10 + carry >= 10 ? 1 : 0;
      count += carry;
      a = Math.floor(a / 10);
      b = Math.floor(b / 10);
    }
    return count;
  }

  function columnTask(level) {
    var spec = { 14: [10, 99, 10, 99], 15: [100, 999, 100, 999], 16: [10, 99, 10, 99], 17: [100, 999, 100, 999], 18: [1000, 8999, 100, 999], 19: [10, 99, 10, 99] }[level];
    var a;
    var b;
    var carries;
    do {
      a = rand(spec[0], spec[1]);
      b = rand(spec[2], spec[3]);
      carries = countCarries(a, b);
    } while (level === 14 || level === 15 ? carries > 0 : level === 16 ? carries !== 1 || a + b > 99 : level === 19 ? a + b < 100 : carries < 1 || (level === 17 && a + b > 999));
    var sum = a + b;
    var cols = String(sum).length;
    var task = { kind: "column", prompt: "What is the sum?", a: a, b: b, cols: cols, da: [], db: [], ans: [], carryIn: [], answer: sum };
    var carry = 0;
    for (var i = 0; i < cols; i++) {
      var x = Math.floor(a / Math.pow(10, i)) % 10;
      var y = Math.floor(b / Math.pow(10, i)) % 10;
      var total = x + y + carry;
      task.da.push(i < String(a).length ? x : null);
      task.db.push(i < String(b).length ? y : null);
      task.ans.push(total % 10);
      task.carryIn.push(carry);
      carry = total >= 10 ? 1 : 0;
    }
    return task;
  }

  function makeAdd(level) {
    var SUM = "What is the sum?";
    var MISS = "What number is missing?";
    var a;
    var b;
    var c;
    if (level === 1) {
      c = rand(2, 5);
      a = rand(1, c - 1);
      return { kind: "number", prompt: "How many in all?", layout: "piles", a: a, b: c - a, answer: c };
    }
    if (level === 2 || level === 3) {
      a = rand(1, 9);
      b = rand(1, 10 - a);
      return numTask(SUM, [a, b, "?"], a + b, level === 2);
    }
    if (level === 4 || level === 6) {
      c = rand(3, 10);
      a = rand(1, c - 1);
      var miss = level === 4 ? "whole" : rand(0, 1) ? "left" : "right";
      return { kind: "number", prompt: level === 6 ? "What is the missing part?" : MISS, layout: "bond", whole: c, left: a, right: c - a, miss: miss, answer: miss === "whole" ? c : miss === "left" ? a : c - a };
    }
    if (level === 5) {
      c = rand(3, 10);
      a = rand(1, c - 1);
      return rand(0, 1) ? numTask(MISS, [a, "?", c], c - a) : numTask(MISS, ["?", c - a, c], a);
    }
    if (level === 7) {
      a = rand(2, 9);
      b = rand(11 - a, 9);
      return numTask(SUM, [a, b, "?"], a + b);
    }
    if (level === 8) {
      c = 10 * rand(3, 10);
      a = 10 * rand(1, c / 10 - 1);
      return rand(0, 1) ? numTask(MISS, [a, "?", c], c - a) : numTask(MISS, ["?", c - a, c], a);
    }
    if (level === 9 || level === 10) {
      return hubTask(level === 9 ? 3 : 4);
    }
    if (level === 11) {
      a = rand(1, 9);
      b = rand(1, 9);
      c = rand(1, 9);
      return numTask(SUM, [a, b, c, "?"], a + b + c);
    }
    if (level === 13) {
      a = 10 * rand(1, 8);
      b = 10 * rand(1, 10 - a / 10);
      return numTask(SUM, [a, b, "?"], a + b);
    }
    if (level === 12) {
      a = -rand(2, 9);
      b = rand(1, -a - 1);
      var below = numTask(SUM, [a, b, "?"], a + b);
      below.neg = true;
      return below;
    }
    if (level >= 14 && level <= 19) {
      return columnTask(level);
    }
    if (level === 20 || level === 21) {
      a = level === 20 ? rand(1, 8) : rand(2, 9);
      b = level === 20 ? rand(1, 9 - a) : rand(11 - a, 9);
      var dec = numTask(SUM, [tenths(a), tenths(b), "?"], (a + b) / 10);
      dec.dec = true;
      return dec;
    }
    var d = rand(3, 9);
    a = rand(1, d - 2);
    b = rand(1, d - 1 - a);
    return { kind: "number", prompt: SUM, layout: "eq", frac: true, terms: [{ fr: [a, d] }, { op: "+" }, { fr: [b, d] }, { op: "=" }, { boxOver: d }], answer: a + b };
  }

  function subPlan(a, b, cols) {
    var plan = { da: [], db: [], ans: [], carryIn: [], borrow: [] };
    var cur = [];
    var i;
    for (i = 0; i < cols; i++) {
      plan.da.push(Math.floor(a / Math.pow(10, i)) % 10);
      plan.db.push(i < String(b).length ? Math.floor(b / Math.pow(10, i)) % 10 : null);
      plan.carryIn.push(0);
      cur.push(plan.da[i]);
    }
    for (i = 0; i < cols; i++) {
      var y = plan.db[i] || 0;
      plan.borrow.push(cur[i] < y);
      if (cur[i] < y) {
        if (i + 1 >= cols || cur[i + 1] === 0) {
          return null;
        }
        cur[i + 1] -= 1;
        cur[i] += 10;
      }
      plan.ans.push(cur[i] - y);
    }
    return plan.ans[cols - 1] === 0 ? null : plan;
  }

  function columnSubTask(level) {
    var spec = { 10: [10, 99, 10, 99], 11: [100, 999, 100, 999], 12: [10, 99, 10, 99], 13: [100, 999, 100, 999], 14: [1000, 9999, 100, 999] }[level];
    var a;
    var b;
    var plan;
    var borrows;
    do {
      a = rand(spec[0], spec[1]);
      b = rand(spec[2], spec[3]);
      plan = b < a ? subPlan(a, b, String(a).length) : null;
      borrows = 0;
      if (plan) {
        for (var i = 0; i < plan.borrow.length; i++) {
          borrows += plan.borrow[i] ? 1 : 0;
        }
      }
    } while (!plan || (level === 10 || level === 11 ? borrows > 0 : level === 12 ? borrows !== 1 : borrows < 1));
    return { kind: "column", op: "-", prompt: "What is the difference?", a: a, b: b, cols: String(a).length, da: plan.da, db: plan.db, ans: plan.ans, carryIn: plan.carryIn, borrow: plan.borrow, answer: a - b };
  }

  function makeSubtract(level) {
    var DIFF = "What is the difference?";
    var MISS = "What number is missing?";
    var MINUS = "\u2212";
    var a;
    var b;
    var c;
    if (level === 1) {
      a = rand(2, 5);
      b = rand(1, a - 1);
      return { kind: "number", prompt: "How many are left?", layout: "takeaway", a: a, b: b, answer: a - b };
    }
    if (level === 2) {
      a = rand(2, 10);
      b = rand(1, a - 1);
      return { kind: "number", prompt: DIFF, layout: "eq", terms: [{ n: a, pile: true, gone: b }, { op: MINUS }, { n: b }, { op: "=" }, { box: true }], answer: a - b };
    }
    if (level === 3) {
      a = rand(2, 10);
      b = rand(1, a - 1);
      return numTask(DIFF, [a, b, "?"], a - b, false, MINUS);
    }
    if (level === 4) {
      c = rand(3, 10);
      a = rand(1, c - 1);
      var side = rand(0, 1) ? "left" : "right";
      return { kind: "number", prompt: "What is the missing part?", layout: "bond", whole: c, left: a, right: c - a, miss: side, answer: side === "left" ? a : c - a };
    }
    if (level === 5) {
      a = rand(3, 10);
      b = rand(1, a - 1);
      return rand(0, 1) ? numTask(MISS, [a, "?", a - b], b, false, MINUS) : numTask(MISS, ["?", b, a - b], a, false, MINUS);
    }
    if (level === 6) {
      a = rand(11, 18);
      b = rand(a - 9, 9);
      return numTask(DIFF, [a, b, "?"], a - b, false, MINUS);
    }
    if (level === 7) {
      a = 10 * rand(2, 10);
      b = 10 * rand(1, a / 10 - 1);
      return numTask(DIFF, [a, b, "?"], a - b, false, MINUS);
    }
    if (level === 8) {
      do {
        a = rand(10, 18);
        b = rand(1, 9);
        c = rand(1, 9);
      } while (a - b - c < 1);
      return numTask(DIFF, [a, b, c, "?"], a - b - c, false, MINUS);
    }
    if (level === 9) {
      a = rand(1, 8);
      b = rand(a + 1, 9);
      var under = numTask(DIFF, [a, b, "?"], a - b, false, MINUS);
      under.neg = true;
      return under;
    }
    if (level >= 10 && level <= 14) {
      return columnSubTask(level);
    }
    if (level === 15 || level === 16) {
      a = level === 15 ? rand(2, 9) : rand(11, 18);
      b = level === 15 ? rand(1, a - 1) : rand(a - 9, 9);
      var dec = numTask(DIFF, [tenths(a), tenths(b), "?"], (a - b) / 10, false, MINUS);
      dec.dec = true;
      return dec;
    }
    var d = rand(3, 9);
    a = rand(2, d - 1);
    b = rand(1, a - 1);
    return { kind: "number", prompt: DIFF, layout: "eq", frac: true, terms: [{ fr: [a, d] }, { op: MINUS }, { fr: [b, d] }, { op: "=" }, { boxOver: d }], answer: a - b };
  }

  function columnMulTask(lo, hi, carry) {
    var a;
    var m;
    var ones;
    do {
      a = rand(lo, hi);
      m = rand(2, 9);
      ones = (a % 10) * m;
    } while (carry === "none" ? a % 10 === 0 || ones > 9 || Math.floor(a / 10) * m > 9 : carry === "one" ? ones < 10 || ones > 19 || a * m > 99 : carry === "more" ? ones < 10 || (ones < 20 && a * m < 100) : ones < 10);
    return mulColumns(a, m);
  }

  function mulColumns(a, m) {
    var product = a * m;
    var cols = String(product).length;
    var task = { kind: "column", op: "*", prompt: "What is the product?", a: a, b: m, cols: cols, da: [], db: [], ans: [], carryIn: [], answer: product };
    var carry = 0;
    for (var i = 0; i < cols; i++) {
      var x = i < String(a).length ? Math.floor(a / Math.pow(10, i)) % 10 : null;
      var total = (x || 0) * m + carry;
      task.da.push(x);
      task.db.push(i === 0 ? m : null);
      task.ans.push(total % 10);
      task.carryIn.push(carry);
      carry = Math.floor(total / 10);
    }
    return task;
  }

  function makeMultiply(level) {
    var PRODUCT = "What is the product?";
    var TIMES = "\u00d7";
    var a;
    var b;
    if (level === 1) {
      a = rand(2, 3);
      b = rand(3, 5);
      var groups = numTask("How many in all?", [a, b, "?"], a * b, false, TIMES);
      groups.layout = "groups";
      groups.a = a;
      groups.b = b;
      return groups;
    }
    if (level === 2) {
      a = rand(2, 4);
      b = rand(2, 5);
      var grid = numTask("How many in all?", [a, b, "?"], a * b, false, TIMES);
      grid.layout = "array";
      grid.a = a;
      grid.b = b;
      return grid;
    }
    if (level >= 3 && level <= 13) {
      b = level === 13 ? rand(2, 10) : level === 12 ? rand(1, 10) : level - 1;
      a = rand(level === 13 ? 2 : 1, 10);
      return rand(0, 1) ? numTask(PRODUCT, [a, b, "?"], a * b, false, TIMES) : numTask(PRODUCT, [b, a, "?"], a * b, false, TIMES);
    }
    if (level === 14 || level === 15) {
      b = level === 14 ? 10 : 100;
      a = rand(2, 99);
      return numTask(PRODUCT, [a, b, "?"], a * b, false, TIMES);
    }
    if (level === 16) {
      return columnMulTask(11, 99, "none");
    }
    if (level === 17) {
      return columnMulTask(12, 99, "one");
    }
    if (level === 18) {
      return columnMulTask(12, 99, "more");
    }
    if (level === 19) {
      return columnMulTask(102, 999, "any");
    }
    if (level === 20) {
      do {
        a = rand(11, 99);
        b = rand(2, 9);
      } while (a % 10 === 0 || (a * b) % 10 === 0);
      var dec = mulColumns(a, b);
      dec.point = 1;
      dec.a = tenths(a);
      dec.answer = tenths(a * b);
      return dec;
    }
    var d = rand(5, 9);
    do {
      a = rand(1, 3);
      b = rand(2, 4);
    } while (a * b >= d);
    return { kind: "number", prompt: PRODUCT, layout: "eq", frac: true, terms: [{ n: b }, { op: TIMES }, { fr: [a, d] }, { op: "=" }, { boxOver: d }], answer: a * b };
  }

  function ldSteps(digits, d) {
    var steps = [];
    var cur = 0;
    for (var i = 0; i < digits.length; i++) {
      cur = cur * 10 + +digits.charAt(i);
      if (!steps.length && cur < d && i < digits.length - 1) {
        continue;
      }
      var q = Math.floor(cur / d);
      steps.push({ end: i, q: q, prod: q * d, rem: cur - q * d });
      cur -= q * d;
    }
    return steps;
  }

  function ldFits(level, D, q, steps) {
    var s = String(D);
    for (var i = 0; i < steps.length; i++) {
      if (steps[i].q === 0) {
        return false;
      }
    }
    if (level === 10) {
      return s.length === 2 && steps.length === 2 && steps[0].rem > 0;
    }
    if (level === 11) {
      return s.length === 3 && steps.length === 3 && (steps[0].rem > 0 || steps[1].rem > 0);
    }
    if (level === 12) {
      return s.length === 3 && steps.length === 2;
    }
    return q % 10 !== 0 && D % 10 !== 0 && s.length <= 3;
  }

  function longDivTask(level) {
    var d;
    var q;
    var D;
    var steps;
    if (level === 13) {
      var fits;
      do {
        d = [2, 4, 5, 8][rand(0, 3)];
        D = rand(11, 99);
        steps = ldSteps(D + "0", d);
        fits = D % d !== 0 && (D * 10) % d === 0;
        for (var z = 0; z < steps.length; z++) {
          if (steps[z].q === 0) {
            fits = false;
          }
        }
      } while (!fits);
      return { kind: "longdiv", prompt: "What is the quotient?", a: D, b: d, digits: D + "0", point: 1, ext: true, steps: steps, answer: tenths((D * 10) / d) };
    }
    if (level === 9) {
      d = rand(2, 4);
      var qs = "";
      var ds = "";
      for (var k = rand(2, 3); k > 0; k--) {
        var qd = rand(1, Math.floor(9 / d));
        qs += qd;
        ds += qd * d;
      }
      return { kind: "longdiv", prompt: "What is the quotient?", a: +ds, b: d, digits: ds, point: 0, steps: ldSteps(ds, d), answer: +qs, simple: true };
    }
    do {
      d = rand(2, 9);
      q = level === 14 ? rand(11, 99) : level <= 10 ? rand(11, 49) : rand(12, 249);
      D = q * d;
      steps = ldSteps(String(D), d);
    } while (!ldFits(level, D, q, steps));
    var dec = level === 14;
    return { kind: "longdiv", prompt: "What is the quotient?", a: dec ? tenths(D) : D, b: d, digits: String(D), point: dec ? 1 : 0, steps: steps, answer: dec ? tenths(q) : q };
  }

  function makeDivide(level) {
    var QUOT = "What is the quotient?";
    var a;
    var b;
    var q;
    if (level === 1 || level === 2) {
      b = level === 1 ? rand(2, 3) : rand(2, 4);
      q = level === 1 ? rand(2, 5) : rand(2, 4);
      var share = numTask(level === 1 ? "How many does each person get?" : F("How many boxes of {0} can you fill?", b), [b * q, b, "?"], q, false, DIVIDE);
      share.layout = level === 1 ? "share" : "makegroups";
      share.a = b * q;
      share.b = b;
      return share;
    }
    if (level === 3) {
      b = rand(2, 10);
      q = rand(1, 10);
      return numTask(QUOT, [b * q, b, "?"], q, false, DIVIDE);
    }
    if (level === 4 || level === 6) {
      b = level === 4 ? 10 : 100;
      q = rand(2, 99);
      return numTask(QUOT, [b * q, b, "?"], q, false, DIVIDE);
    }
    if (level === 5 || level === 7) {
      b = level === 5 ? 10 : 100;
      do {
        a = level === 5 ? rand(11, 999) : rand(0, 1) ? rand(101, 999) : rand(1001, 9999);
      } while (a % 10 === 0);
      var point = numTask(QUOT, [a, b, "?"], a / b, false, DIVIDE);
      point.dec = level === 5 ? true : 2;
      return point;
    }
    if (level === 8) {
      b = rand(2, 9);
      q = rand(1, 9);
      a = b * q + rand(1, b - 1);
      var rest = numTask("What is the quotient and the remainder?", [a, b, "?"], q, false, DIVIDE);
      rest.terms.push({ word: "remainder" }, { box: 2 });
      rest.answer2 = a - b * q;
      return rest;
    }
    return longDivTask(level);
  }

  function gcd(x, y) {
    while (y) {
      var r = x % y;
      x = y;
      y = r;
    }
    return x;
  }

  function piePt(a) {
    var r = (a * Math.PI) / 180;
    return Math.round((60 + 54 * Math.cos(r)) * 100) / 100 + " " + Math.round((60 + 54 * Math.sin(r)) * 100) / 100;
  }

  function pieSvg(sizes, on) {
    var html = '<svg class="lv-fp" viewBox="0 0 120 120" width="120" height="120" aria-hidden="true" focusable="false"><circle class="lv-fp-disc" cx="60" cy="60" r="54"/>';
    var cuts = "";
    var a = -90;
    for (var i = 0; i < sizes.length; i++) {
      var b = a + sizes[i];
      if (i < on) {
        html += sizes.length === 1 ? '<circle class="lv-fp-slice" cx="60" cy="60" r="54"/>' : '<path class="lv-fp-slice" d="M60 60L' + piePt(a) + "A54 54 0 " + (b - a > 180 ? 1 : 0) + " 1 " + piePt(b) + 'Z"/>';
      }
      if (sizes.length > 1) {
        cuts += '<path class="lv-fp-cut" d="M60 60L' + piePt(a) + '"/>';
      }
      a = b;
    }
    return html + cuts + '<circle class="lv-fp-rim" cx="60" cy="60" r="54"/></svg>';
  }

  var UNEVEN = { 2: [130, 230], 3: [70, 120, 170], 4: [50, 80, 100, 130] };

  function pieSide(parts, on, uneven) {
    var sizes = [];
    for (var i = 0; i < parts; i++) {
      sizes.push(360 / parts);
    }
    return { pie: uneven ? UNEVEN[parts] : sizes, parts: parts, on: on, uneven: !!uneven };
  }

  function pieWords(side) {
    return F(side.uneven ? "{0} parts of different sizes, {1} colored" : "{0} equal parts, {1} colored", side.parts, side.on);
  }

  function pieChoice(n, d, wrongs) {
    var wrong = wrongs[rand(0, wrongs.length - 1)];
    var right = pieSide(d, n, false);
    var first = rand(0, 1);
    return { kind: "pick", prompt: "Which picture shows this fraction?", show: [n, d], left: first ? wrong : right, right: first ? right : wrong, pick: first ? 1 : 0 };
  }

  function decWords(w, t) {
    return (w === 1 ? T("1 whole") : F("{0} wholes", w)) + T(" and ") + (t === 1 ? T("1 tenth") : F("{0} tenths", t));
  }

  function decBigger() {
    var k = rand(0, 3);
    var w = rand(1, 5);
    var t = rand(k === 1 ? 2 : 1, 9);
    var v = (w * 10 + t) / 10;
    var ww = w === 1 ? T("1 whole") : F("{0} wholes", w);
    var tw = t === 1 ? T("1 tenth") : F("{0} tenths", t);
    if (k === 0) {
      return { kind: "number", prompt: F("Write {0} and {1} as a number:", ww, tw), layout: "eq", terms: [{ box: true }], answer: v, dec: true, say: F("{0} and {1} is {2}.", ww, tw, v) };
    }
    if (k === 1) {
      return { kind: "number", prompt: F("{0} is {1} and how many tenths?", v, ww), layout: "eq", terms: [{ box: true }, { word: "tenths" }], answer: t, say: F("{0} is {1} and {2}.", v, ww, tw) };
    }
    if (k === 2) {
      var say = F("{0} is {1}, so {0} = {2} + {3}.", v, decWords(w, t), w, t / 10);
      if (rand(0, 1)) {
        return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: [{ n: v }, { op: "=" }, { n: w }, { op: "+" }, { box: true }], answer: t / 10, dec: true, say: say };
      }
      return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: [{ n: w }, { op: "+" }, { n: t / 10 }, { op: "=" }, { box: true }], answer: v, dec: true, say: say };
    }
    var o = rand(0, 2);
    var seq = [];
    for (var s = 0; s < 3; s++) {
      seq.push((w * 10 - 3 + o + s) / 10);
    }
    return { kind: "number", prompt: "What number comes next?", layout: "pattern", seq: seq, answer: (w * 10 + o) / 10, dec: true, trim: true, say: F("Count on by 0.1. 10 tenths make 1 whole, so after {0} comes {1}.", (w * 10 - 1) / 10, w) };
  }

  function decLine(a, t, small) {
    var svg = '<svg class="lv-dnl' + (small ? "" : " lv-dnl-task") + '" viewBox="0 0 320 90" width="320" height="90" aria-hidden="true" focusable="false"><path class="lv-dnl-axis" d="M20 40H300M20 28V52M300 28V52"/>';
    for (var i = 1; i < 10; i++) {
      svg += '<path class="lv-dnl-small" d="M' + (20 + 28 * i) + ' 32V48"/>';
    }
    return svg + '<text class="lv-dnl-num" x="20" y="82" text-anchor="middle">' + a + '</text><text class="lv-dnl-num" x="300" y="82" text-anchor="middle">' + (a + 1) + '</text><circle class="lv-dnl-dot" cx="' + (20 + 28 * t) + '" cy="40" r="8"/></svg>';
  }

  function decOnLine() {
    var a;
    var t;
    var v;
    var i;
    if (rand(0, 1)) {
      a = rand(1, 5);
      t = rand(1, 9);
      v = (a * 10 + t) / 10;
      return { kind: "number", prompt: "What number is at the dot?", layout: "pic", pic: decLine(a, t), alt: F("A number line from {0} to {1} in 10 equal steps. The dot is {2} steps after {0}.", a, a + 1, t), terms: [{ box: true }], answer: v, dec: true, say: F("The dot is {0} after {1}, so it is {2}.", t === 1 ? T("1 tenth") : F("{0} tenths", t), a, v) };
    }
    do {
      a = rand(0, 9);
      t = rand(1, 9);
    } while (a === 6 || (a === 7 && t === 6));
    v = (a * 10 + t) / 10;
    var near = [a - 1, a + 1, t];
    var lows = [];
    while (near.length) {
      var x = patTake(near);
      if (x >= 0 && x !== a && x !== 6 && lows.indexOf(x) < 0 && lows.length < 2) {
        lows.push(x);
      }
    }
    for (i = 2; lows.length < 2; i++) {
      if (a + i !== 6 && lows.indexOf(a + i) < 0) {
        lows.push(a + i);
      }
    }
    lows.push(a);
    var options = [];
    var pick = 0;
    while (lows.length) {
      var low = patTake(lows);
      if (low === a) {
        pick = options.length;
      }
      options.push({ word: F("{0} and {1}", low, low + 1), wide: true });
    }
    return { kind: "pick", prompt: F("Which two whole numbers is {0} between?", v), options: options, left: options[0], right: options[1], pick: pick, say: F("{0} is more than {1} but less than {2}.", v, a, a + 1) };
  }

  function decTenthsWord(x) {
    return x === 1 ? T("1 tenth") : F("{0} tenths", x);
  }

  function decHundredthsWord(x) {
    return x === 1 ? T("1 hundredth") : F("{0} hundredths", x);
  }

  function decRuler(lo, hi, c) {
    var svg = '<svg class="lv-dnl lv-dnl-task" viewBox="0 0 320 90" width="320" height="90" aria-hidden="true" focusable="false"><path class="lv-dnl-axis" d="M20 40H300M20 28V52M300 28V52"/>';
    for (var i = 1; i < 10; i++) {
      svg += '<path class="lv-dnl-small" d="M' + (20 + 28 * i) + ' 32V48"/>';
    }
    return svg + '<text class="lv-dnl-num" x="20" y="82" text-anchor="middle">' + lo + '</text><text class="lv-dnl-num" x="300" y="82" text-anchor="middle">' + hi + '</text><circle class="lv-dnl-dot" cx="' + (20 + 28 * c) + '" cy="40" r="8"/></svg>';
  }

  function decHundredths() {
    var k = rand(0, 3);
    var w;
    var h;
    var s;
    do {
      w = k === 0 ? 0 : rand(1, 5);
      h = k === 1 || k === 3 ? rand(1, 99) : rand(11, 99);
      s = w + "." + (h < 10 ? "0" : "") + h;
    } while (h % 10 === 0 || (s.indexOf("6") >= 0 && s.indexOf("7") >= 0));
    var v = (w * 100 + h) / 100;
    var hw = h === 1 ? T("1 hundredth") : F("{0} hundredths", h);
    var ww = w === 1 ? T("1 whole") : F("{0} wholes", w);
    if (k === 0) {
      return { kind: "number", prompt: "How many hundredths?", layout: "eq", terms: [{ n: v }, { op: "=" }, { box: true }, { word: "hundredths" }], answer: h, say: F("{0} is {1} hundredths.", v, h) };
    }
    if (k === 1) {
      return { kind: "number", prompt: F("Write {0} and {1} as a number:", ww, hw), layout: "eq", terms: [{ box: true }], answer: v, dec: 2, say: h < 10 ? F("{0} and {1} is {2}. You need the 0 after the point, because {3} would be tenths.", ww, hw, s, w + "." + h) : F("{0} and {1} is {2}.", ww, hw, s) };
    }
    if (k === 2) {
      return { kind: "number", prompt: F("{0} is {1} and how many hundredths?", s, ww), layout: "eq", terms: [{ box: true }, { word: "hundredths" }], answer: h, say: F("{0} is {1} and {2}.", s, ww, hw) };
    }
    var lo = (w * 100 + h - (h % 10)) / 100;
    var hi = (w * 100 + h - (h % 10) + 10) / 100;
    var c = h % 10;
    return { kind: "number", prompt: "What number is at the dot?", layout: "pic", pic: decRuler(lo, hi, c), alt: F("A number line from {0} to {1} split into 10 hundredths. The dot is {2} hundredths after {0}.", lo, hi, c), terms: [{ box: true }], answer: v, dec: 2, say: F("The dot is {0} after {1}, so it is {2}.", c === 1 ? T("1 hundredth") : F("{0} hundredths", c), lo, s) };
  }

  function decPlace() {
    var k = rand(0, 3);
    var d;
    do {
      d = [rand(1, 9), rand(1, 9), rand(1, 9)];
    } while (d[0] === d[1] || d[1] === d[2] || d[0] === d[2] || (d.indexOf(6) >= 0 && d.indexOf(7) >= 0));
    var s = d[0] + "." + d[1] + d[2];
    var v = (d[0] * 100 + d[1] * 10 + d[2]) / 100;
    var p = rand(0, 2);
    var place = [T("wholes"), T("tenths"), T("hundredths")];
    var worth = [d[0], d[1] / 10, d[2] / 100];
    var name = function (digit, i) {
      return digit === 1 ? F("1 {0}", [T("whole"), T("tenth"), T("hundredth")][i]) : F("{0} {1}", digit, place[i]);
    };
    if (k === 0) {
      var opts = [];
      for (var i = 0; i < 3; i++) {
        opts.push({ word: name(d[p], i), wide: true });
      }
      return { kind: "pick", prompt: F("What is the {0} in {1} worth?", d[p], s), options: opts, left: opts[0], right: opts[1], pick: p, say: F("In {0}, the {1} is in the {2} place, so it is worth {3}.", s, d[p], place[p], name(d[p], p)) };
    }
    if (k === 1) {
      return { kind: "number", prompt: F("What is the {0} in {1} worth as a number?", d[p], s), layout: "eq", terms: [{ box: true }], answer: worth[p], dec: p === 2 ? 2 : p === 1, say: F("The {0} is {1}, which is {2}.", d[p], name(d[p], p), worth[p]) };
    }
    if (k === 2) {
      var terms = [{ n: d[0] }, { op: "+" }, { n: worth[1] }, { op: "+" }, { n: worth[2] }, { op: "=" }, { n: v }];
      var q = [0, 2, 4, 6][rand(0, 3)];
      var answer = terms[q].n;
      terms[q] = { box: true };
      return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: terms, answer: answer, dec: q === 0 ? false : q === 2 ? true : 2, say: F("{0} is {1}, {2} and {3}, so {0} = {4} + {5} + {6}.", s, name(d[0], 0), name(d[1], 1), name(d[2], 2), d[0], worth[1], worth[2]) };
    }
    var nums = [];
    var pick = 0;
    for (var r = 0; r < 3; r++) {
      var e = [d[r % 3], d[(r + 1) % 3], d[(r + 2) % 3]];
      if (e[p] === d[0]) {
        pick = r;
      }
      nums.push({ num: (e[0] * 100 + e[1] * 10 + e[2]) / 100, wide: true });
    }
    return { kind: "pick", prompt: F("Which number has {0}?", name(d[0], p)), options: nums, left: nums[0], right: nums[1], pick: pick, say: F("{0} has the {1} in the {2} place.", nums[pick].num, d[0], place[p]) };
  }

  function decZeros() {
    var k = rand(0, 3);
    var w;
    var t;
    var x;
    do {
      w = rand(0, 5);
      t = rand(1, 9);
      x = w + "." + t;
    } while ((x.indexOf("6") >= 0 && x.indexOf("7") >= 0) || (w === 6 || t === 6) && (w === 7 || t === 7));
    var x0 = x + "0";
    var xz = w + ".0" + t;
    if (k === 0) {
      var same = rand(0, 1) === 1;
      var whole = same && rand(0, 3) === 0 && w > 0;
      var a = whole ? String(w) : x;
      var b = whole ? w + ".0" : same ? x0 : xz;
      var flip = rand(0, 1) === 1;
      var opts = [{ word: "Yes" }, { word: "No" }];
      return { kind: "pick", prompt: F("Do {0} and {1} have the same value?", flip ? b : a, flip ? a : b), options: opts, left: opts[0], right: opts[1], pick: same ? 0 : 1, say: same ? F("{0} and {1} have the same value. A zero at the end does not change the value.", a, b) : F("{0} has {1}, but {2} has {3}, so they do not have the same value.", x, decTenthsWord(t), xz, decHundredthsWord(t)) };
    }
    if (k === 1) {
      var shift = (w * 10 + t) + ".0";
      var list = [x0, xz, shift];
      var nums = [];
      var pick = 0;
      while (list.length) {
        var item = patTake(list);
        if (item === x0) {
          pick = nums.length;
        }
        nums.push({ num: item, wide: true });
      }
      return { kind: "pick", prompt: F("Which number has the same value as {0}?", x), options: nums, left: nums[0], right: nums[1], pick: pick, say: F("{0} has the same value as {1}. The zero at the end does not change the value.", x0, x) };
    }
    if (k === 2) {
      return { kind: "number", prompt: "How many hundredths?", layout: "eq", terms: [{ n: "0." + t }, { op: "=" }, { box: true }, { word: "hundredths" }], answer: t * 10, say: F("0.{0} is {1}, which is {2} hundredths.", t, decTenthsWord(t), t * 10) };
    }
    return { kind: "number", prompt: F("Write {0} with one decimal:", x0), layout: "eq", terms: [{ box: true }], answer: (w * 10 + t) / 10, dec: true, say: F("{0} without the zero at the end is {1}.", x0, x) };
  }

  function decText(v) {
    var w = Math.floor(v / 100);
    var h = v % 100;
    return h === 0 ? String(w) : h % 10 === 0 ? w + "." + h / 10 : w + "." + (h < 10 ? "0" : "") + h;
  }

  function decCompare() {
    var x;
    var y;
    var va;
    var vb;
    var same = rand(0, 5) === 0;
    do {
      var w = rand(0, 3);
      var trap = rand(0, 2);
      if (trap === 0) {
        va = w * 100 + 10 * rand(1, 9);
        vb = w * 100 + rand(1, 99);
      } else if (trap === 1) {
        va = w * 100 + 10 * rand(2, 9);
        vb = va - rand(1, 9);
      } else {
        va = (w + 1) * 100 + 10 * rand(0, 9);
        vb = w * 100 + rand(11, 99);
      }
      x = decText(va);
      y = same ? x + (x.indexOf(".") >= 0 ? "0" : ".0") : decText(vb);
      if (same) {
        vb = va;
      }
    } while ((!same && (va === vb || vb % 10 === 0)) || (/6/.test(x + y) && /7/.test(x + y)));
    if (rand(0, 1)) {
      var tmp = x;
      x = y;
      y = tmp;
      tmp = va;
      va = vb;
      vb = tmp;
    }
    var sign = va > vb ? ">" : va < vb ? "<" : "=";
    var say;
    if (sign === "=") {
      say = F("{0} and {1} have the same value. A zero at the end does not change the value.", x, y);
    } else if (Math.floor(va / 100) !== Math.floor(vb / 100)) {
      say = F("Compare the wholes first: {0} and {1}, so {2} {3} {4}.", Math.floor(va / 100), Math.floor(vb / 100), x, sign, y);
    } else {
      say = F("Compare the decimals as hundredths: {0} and {1}, so {2} {3} {4}.", decHundredthsWord(va % 100), decHundredthsWord(vb % 100), x, sign, y);
    }
    if (sign !== "=" && rand(0, 1)) {
      var opts = [{ num: x, wide: true }, { num: y, wide: true }];
      return { kind: "pick", prompt: "Which is bigger?", options: opts, left: opts[0], right: opts[1], pick: va > vb ? 0 : 1, say: say };
    }
    return { kind: "sign", left: num(x), right: num(y), say: say };
  }

  function decOrder() {
    var k = rand(0, 2);
    var w;
    var v;
    var texts;
    do {
      w = rand(0, 3);
      var a = 10 * rand(1, 9);
      var b = 10 * rand(1, 9);
      var c = rand(1, 99);
      v = [w * 100 + a, w * 100 + b, w * 100 + c];
      texts = [decText(v[0]), decText(v[1]), decText(v[2])];
    } while (a === b || c % 10 === 0 || c >= Math.max(a, b) || (/6/.test(texts.join()) && /7/.test(texts.join())));
    var order = [0, 1, 2];
    var shown = [];
    var vals = [];
    while (order.length) {
      var i = patTake(order);
      shown.push(texts[i]);
      vals.push(v[i]);
    }
    var sorted = vals.slice().sort(function (x, y) {
      return x - y;
    });
    var text = function (val) {
      return shown[vals.indexOf(val)];
    };
    var asc = [text(sorted[0]), text(sorted[1]), text(sorted[2])].join(", ");
    if (k < 2) {
      var opts = [];
      for (var j = 0; j < 3; j++) {
        opts.push({ num: shown[j], wide: true });
      }
      var target = k === 0 ? sorted[0] : sorted[2];
      return { kind: "pick", prompt: k === 0 ? "Which is the smallest?" : "Which is the biggest?", options: opts, left: opts[0], right: opts[1], pick: vals.indexOf(target), say: F(k === 0 ? "From smallest to biggest: {0}. So {1} is the smallest." : "From smallest to biggest: {0}. So {1} is the biggest.", asc, text(target)) };
    }
    var byLength = vals.slice().sort(function (x, y) {
      var dx = text(x).length - text(y).length;
      return dx || x - y;
    });
    var lists = [asc, [text(byLength[0]), text(byLength[1]), text(byLength[2])].join(", "), [text(sorted[2]), text(sorted[1]), text(sorted[0])].join(", ")];
    if (lists[1] === asc) {
      lists[1] = [text(sorted[1]), text(sorted[0]), text(sorted[2])].join(", ");
    }
    var picks = [0, 1, 2];
    var options = [];
    var pick = 0;
    while (picks.length) {
      var p = patTake(picks);
      if (p === 0) {
        pick = options.length;
      }
      options.push({ word: lists[p], wide: true });
    }
    return { kind: "pick", prompt: "Which list goes from smallest to biggest?", options: options, left: options[0], right: options[1], pick: pick, say: F("From smallest to biggest: {0}. More digits does not mean a bigger value.", asc) };
  }

  function decRound() {
    var k = rand(0, 2);
    var w;
    var t;
    var h;
    var x;
    var r;
    do {
      w = rand(0, 9);
      t = rand(1, 9);
      h = k === 2 ? rand(1, 9) : 0;
      x = w + "." + t + (h ? h : "");
      r = t >= 5 ? w + 1 : w;
    } while ((k === 1 && t === 5) || (/6/.test(x + " " + w + " " + (w + 1)) && /7/.test(x + " " + w + " " + (w + 1))));
    var why = t === 5 && !h ? F("{0} is exactly in the middle between {1} and {2}, and then you round up to {2}.", x, w, w + 1) : t >= 5 ? F("The tenths digit is {0}, which is 5 or more, so {1} rounds up to {2}.", t, x, r) : F("The tenths digit is {0}, which is less than 5, so {1} rounds down to {2}.", t, x, r);
    if (k === 1) {
      var first = rand(0, 1);
      var lo = { num: w };
      var hi = { num: w + 1 };
      var lower = r === w;
      return { kind: "pick", prompt: F("Is {0} closer to {1} or {2}?", x, w, w + 1), left: lo, right: hi, pick: lower ? 0 : 1, say: F("{0} is closer to {1}. {2}", x, r, why) };
    }
    return { kind: "number", prompt: F("Round {0} to the nearest whole number:", x), layout: "eq", terms: [{ box: true }], answer: r, say: why };
  }

  function decRoundOne() {
    var k = rand(0, 1);
    var v;
    var x;
    var lo;
    var hi;
    do {
      v = rand(0, 9) * 100 + rand(0, 9) * 10 + rand(1, 9);
      x = decText(v);
      lo = (v - (v % 10)) / 100;
      hi = (v - (v % 10) + 10) / 100;
    } while ((k === 1 && v % 10 === 5) || v < 100 || (/6/.test(x + " " + lo + " " + hi) && /7/.test(x + " " + lo + " " + hi)));
    var h = v % 10;
    var r = h >= 5 ? hi : lo;
    var rt = r.toFixed(1);
    var why = h === 5 ? F("{0} is exactly in the middle between {1} and {2}, and then you round up to {3}.", x, lo.toFixed(1), hi.toFixed(1), rt) : h > 5 ? F("The second decimal is {0}, which is 5 or more, so {1} rounds up to {2}.", h, x, rt) : F("The second decimal is {0}, which is less than 5, so {1} rounds down to {2}.", h, x, rt);
    if (k === 1) {
      var first = { num: lo.toFixed(1), wide: true };
      var second = { num: hi.toFixed(1), wide: true };
      var opts = [first, second];
      return { kind: "pick", prompt: F("Is {0} closer to {1} or {2}?", x, lo.toFixed(1), hi.toFixed(1)), options: opts, left: first, right: second, pick: h >= 5 ? 1 : 0, say: F("{0} is closer to {1}. {2}", x, rt, why) };
    }
    return { kind: "number", prompt: F("Round {0} to one decimal:", x), layout: "eq", terms: [{ box: true }], answer: r, dec: true, say: why };
  }

  function decTimes() {
    var TIMES = "\u00d7";
    var k = rand(0, 3);
    var by = k === 0 ? 10 : k === 1 ? 100 : [10, 100][rand(0, 1)];
    var h;
    var x;
    var r;
    var other;
    do {
      h = rand(0, 9) * 100 + rand(1, 9) * 10 + (rand(0, 1) ? rand(1, 9) : 0);
      x = decText(h);
      r = by === 10 ? h / 10 : h;
      other = by === 10 ? h : h / 10;
    } while (/6/.test(x + " " + r + " " + other) && /7/.test(x + " " + r + " " + other));
    var why = by === 10 ? F("Every digit moves one place to the left, so {0} {1} 10 = {2}.", x, TIMES, r) : h % 10 === 0 ? F("Every digit moves two places to the left, and a 0 fills the ones place, so {0} {1} 100 = {2}.", x, TIMES, r) : F("Every digit moves two places to the left, so {0} {1} 100 = {2}.", x, TIMES, r);
    if (k === 2) {
      var first = { num: h / 10, wide: true };
      var second = { num: h, wide: true };
      return { kind: "pick", prompt: F("What is {0} {1} {2}?", x, TIMES, by), options: [first, second], left: first, right: second, pick: by === 10 ? 0 : 1, say: why };
    }
    if (k === 3) {
      return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: [{ n: x }, { op: TIMES }, { box: true }, { op: "=" }, { n: r }], answer: by, say: why };
    }
    return { kind: "number", prompt: "What is the product?", layout: "eq", terms: [{ n: x }, { op: TIMES }, { n: by }, { op: "=" }, { box: true }], answer: r, dec: true, trim: true, say: why };
  }

  function decFrac() {
    var k = rand(0, 2);
    var hund = rand(0, 1) === 1;
    var v;
    do {
      v = hund ? rand(1, 99) : rand(1, 9);
    } while ((hund && v % 10 === 0) || (/6/.test(String(v)) && /7/.test(String(v))));
    var den = hund ? 100 : 10;
    var x = "0." + (hund && v < 10 ? "0" : "") + v;
    var why = F("{0} is {1}, so {0} = {2}/{3}.", x, hund ? decHundredthsWord(v) : decTenthsWord(v), v, den);
    if (k === 0) {
      return { kind: "number", prompt: "What number is missing?", layout: "eq", frac: true, terms: [{ n: x }, { op: "=" }, { boxOver: den }], answer: v, say: why };
    }
    if (k === 1) {
      return { kind: "number", prompt: "What is it as a decimal number?", layout: "eq", frac: true, terms: [{ fr: [v, den] }, { op: "=" }, { box: true }], answer: v / den, dec: hund ? 2 : true, say: why };
    }
    var right = frac(v, den);
    var wrong = frac(v, hund ? 10 : 100);
    var first = rand(0, 1);
    return { kind: "pick", prompt: F("Which fraction is the same as {0}?", x), left: first ? wrong : right, right: first ? right : wrong, pick: first ? 1 : 0, say: why };
  }

  function makeDecimals(level) {
    if (level === 12) {
      return decFrac();
    }
    if (level === 11) {
      return decTimes();
    }
    if (level === 10) {
      return decRoundOne();
    }
    if (level === 9) {
      return decRound();
    }
    if (level === 8) {
      return decOrder();
    }
    if (level === 7) {
      return decCompare();
    }
    if (level === 6) {
      return decZeros();
    }
    if (level === 5) {
      return decPlace();
    }
    if (level === 4) {
      return decHundredths();
    }
    if (level === 3) {
      return decOnLine();
    }
    if (level === 2) {
      return decBigger();
    }
    var t = rand(0, 2);
    var n = t === 2 ? rand(2, 9) : rand(1, 9);
    var dec = n / 10;
    if (t === 0) {
      return { kind: "number", prompt: "What number is at the dot?", layout: "pic", pic: decLine(0, n), alt: F("A number line from 0 to 1 in 10 equal steps. The dot is {0} steps after 0.", n), terms: [{ box: true }], answer: dec, dec: true, say: F(n === 1 ? "The dot is 1 tenth after 0, so it is 0.1." : "The dot is {0} tenths after 0, so it is {1}.", n, dec) };
    }
    if (t === 1) {
      var m;
      do {
        m = [10 - n, n + 1, n - 1][rand(0, 2)];
      } while (m < 1 || m > 9 || m === n || (n === 6 && m === 7) || (n === 7 && m === 6));
      var first = rand(0, 1);
      var right = { line: n };
      var wrong = { line: m };
      return { kind: "pick", prompt: F("Which line shows {0}?", dec), left: first ? wrong : right, right: first ? right : wrong, pick: first ? 1 : 0, say: F(n === 1 ? "0.1 is 1 tenth, so the dot is 1 step after 0." : "{0} is {1} tenths, so the dot is {1} steps after 0.", dec, n) };
    }
    return { kind: "number", prompt: "How many tenths?", layout: "eq", terms: [{ n: dec }, { op: "=" }, { box: true }, { word: "tenths" }], answer: n, say: F("{0} is {1} tenths.", dec, n) };
  }

  function pctRing(v, small, done) {
    var a = (v * 3.6 * Math.PI) / 180;
    var size = small ? 120 : 200;
    return '<svg class="lv-pct-ring" viewBox="' + (small ? "8 8 144 144" : "4 4 152 152") + '" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false">' + (small ? '<circle class="lv-pct-disc" cx="80" cy="80" r="72"/>' : "") + '<circle class="lv-pct-base" cx="80" cy="80" r="60" stroke-width="22"/><path class="' + (done ? "lv-pct-done" : "lv-pct-on") + '" stroke-width="22" d="M80 20A60 60 0 ' + (v > 50 ? 1 : 0) + " 1 " + (80 + 60 * Math.sin(a)).toFixed(1) + " " + (80 - 60 * Math.cos(a)).toFixed(1) + '"/></svg>';
  }

  function pctThree(v, w) {
    var opts;
    var pool;
    do {
      opts = w === undefined ? [v] : [v, w];
      pool = [10, 20, 30, 40, 50, 60, 70, 80, 90];
      while (opts.length < 3 && pool.length) {
        var x = patTake(pool);
        var far = true;
        for (var i = 0; i < opts.length; i++) {
          if (Math.abs(opts[i] - x) < 20) {
            far = false;
          }
        }
        if (far) {
          opts.push(x);
        }
      }
    } while (opts.length < 3);
    var order = [];
    while (opts.length) {
      order.push(patTake(opts));
    }
    return order;
  }

  function pctLeft() {
    var k = rand(0, 3);
    var v;
    if (k === 3) {
      do {
        v = rand(1, 19) * 5;
      } while (/6/.test(v + " " + (100 - v)) && /7/.test(v + " " + (100 - v)));
      return { kind: "number", prompt: F("A download is {0}% done. What percent is left?", v), layout: "eq", terms: [{ box: true }, { unit: "%" }], answer: 100 - v, say: F("All of it is 100%, and {0}% + {1}% = 100%.", v, 100 - v) };
    }
    do {
      v = rand(1, 9) * 10;
    } while (v === 50);
    var vals = pctThree(100 - v, v);
    var options = [];
    for (var i = 0; i < 3; i++) {
      options.push({ num: vals[i] + "%", wide: true });
    }
    var say = F("All of it is 100%, and {0}% + {1}% = 100%. So {1}% is left.", v, 100 - v);
    var task = { kind: "pick", prompt: F("A download is {0}% done. How much is left?", v), options: options, left: options[0], right: options[1], pick: vals.indexOf(100 - v), say: say };
    if (k < 2) {
      task.prompt = "The blue part is done. How much is left?";
      task.row = pctRing(v, false, true);
      task.rowAlt = F("A circle where {0}% is blue and the rest is grey.", v);
    }
    return task;
  }

  function pctForms() {
    var k = rand(0, 5);
    var v;
    var d;
    var opts;
    do {
      v = rand(0, 3) === 0 ? rand(1, 9) : rand(10, 99);
      d = String(v / 100);
      opts = v < 10 ? [d, String(v / 10), String(v)] : v % 10 === 0 ? [d, String(v / 10), String(v / 1000)] : [d, String(v / 10), String(v)];
    } while ((k === 4 && v % 10 === 0) || (/6/.test(v + " " + opts.join(" ")) && /7/.test(v + " " + opts.join(" "))));
    var hw = decHundredthsWord(v);
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var options = [];
    if (k < 2) {
      for (var i = 0; i < 3; i++) {
        options.push({ num: opts[pos[i]], wide: true });
      }
      return { kind: "pick", prompt: F("What is {0}% as a decimal?", v), options: options, left: options[0], right: options[1], pick: pos.indexOf(0), say: F("{0}% is {1}, so it is {2}.", v, hw, d) };
    }
    if (k < 4) {
      var fr = [frac(v, 100), frac(v, 10), frac(100, v)];
      for (i = 0; i < 3; i++) {
        options.push(fr[pos[i]]);
      }
      return { kind: "pick", prompt: F("What is {0}% as a fraction?", v), options: options, left: options[0], right: options[1], pick: pos.indexOf(0), say: F("{0}% means {0} out of 100, so it is {0}/100.", v) };
    }
    if (k === 4) {
      return { kind: "number", prompt: F("Write {0}% as a decimal:", v), layout: "eq", terms: [{ box: true }], answer: v / 100, dec: 2, say: F("{0}% is {1}, so it is {2}.", v, hw, d) };
    }
    return { kind: "number", prompt: "What percent is it?", layout: "eq", frac: true, terms: [{ fr: [v, 100] }, { op: "=" }, { box: true }, { unit: "%" }], answer: v, say: F("{0}/100 is {0} out of 100, so it is {0}%.", v) };
  }

  function pctCommon() {
    var k = rand(0, 3);
    var q = [[25, 1, 4, "one quarter"], [50, 1, 2, "one half"], [75, 3, 4, "three quarters"]];
    var t = rand(0, 2);
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var v = q[t][0];
    var say = F("{0}% is {1}, {2}/{3}.", v, q[t][3], q[t][1], q[t][2]);
    var options = [];
    for (var i = 0; i < 3; i++) {
      var e = q[pos[i]];
      options.push(k === 0 ? frac(e[1], e[2]) : k === 1 ? { num: e[0] + "%", wide: true } : { pct: e[0] });
    }
    var pick = pos.indexOf(t);
    if (k === 0) {
      return { kind: "pick", prompt: F("What is {0}% as a fraction?", v), options: options, left: options[0], right: options[1], pick: pick, say: say };
    }
    if (k === 1) {
      return { kind: "pick", prompt: "What percent is this fraction?", show: [q[t][1], q[t][2]], options: options, left: options[0], right: options[1], pick: pick, say: say };
    }
    if (k === 2) {
      return { kind: "pick", prompt: F("Which circle shows {0}?", q[t][3]), options: options, left: options[0], right: options[1], pick: pick, say: say };
    }
    return { kind: "number", prompt: "What percent is it?", layout: "eq", frac: true, terms: [{ fr: [q[t][1], q[t][2]] }, { op: "=" }, { box: true }, { unit: "%" }], answer: v, say: say };
  }

  function pctOf() {
    var TIMES = "\u00d7";
    var k = rand(0, 3);
    var p;
    var n;
    var r;
    var all;
    do {
      p = rand(1, 9) * 10;
      n = rand(1, 10) * 10;
      r = (p * n) / 100;
      all = p + " " + n + " " + r + " " + r * 10 + " " + (n - r) + " " + p * n;
    } while (/6/.test(all) && /7/.test(all));
    var say = F("{0} {1} {2} = {3}, and {3} {4} 100 = {5}. So {0}% of {2} is {5}.", p, TIMES, n, p * n, DIVIDE, r);
    var vals;
    var right;
    if (k === 3) {
      return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: [{ n: p + "%" }, { word: "of" }, { n: n }, { op: "=" }, { box: true }], answer: r, say: say };
    }
    if (k === 2) {
      vals = [10, 100, 1000];
      right = 100;
      say = F("Percent means per hundred, so you divide by 100. {0}% of {1} = {0} {2} {1} {3} 100 = {4}.", p, n, TIMES, DIVIDE, r);
    } else {
      vals = [r, r * 10, n - r === r ? p * n : n - r];
      right = r;
    }
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var options = [];
    for (var i = 0; i < 3; i++) {
      options.push({ num: vals[pos[i]], wide: true });
    }
    var prompt = k === 2 ? F("{0}% of {1} = {0} {2} {1} {3} ?", p, n, TIMES, DIVIDE) : F("What is {0}% of {1}?", p, n);
    return { kind: "pick", prompt: prompt, options: options, left: options[0], right: options[1], pick: pos.indexOf(vals.indexOf(right)), say: say };
  }

  function pctWhat() {
    var TIMES = "\u00d7";
    var k = rand(0, 3);
    var p;
    var t;
    var a;
    var all;
    do {
      p = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90][rand(0, 10)];
      t = [20, 40, 60, 80, 100, 200][rand(0, 5)];
      a = (p * t) / 100;
      all = p + " " + t + " " + a + " " + (100 - p) + " " + p / 100;
    } while (a % 1 !== 0 || a === p || a === 100 - p || p === 50 || (/6/.test(all) && /7/.test(all)));
    var say = F("{0} {1} {2} = {3}, and {3} {4} 100 = {5}. So {0} is {5}% of {2}.", a, DIVIDE, t, String(p / 100), TIMES, p);
    var prompt = F("What percent of {0} is {1}?", t, a);
    if (k === 3) {
      return { kind: "number", prompt: prompt, layout: "eq", terms: [{ box: true }, { unit: "%" }], answer: p, say: say };
    }
    var vals = k === 1 ? [F("{0} {1} {2} {3} 100", a, DIVIDE, t, TIMES), F("{0} {1} {2} {3} 100", t, DIVIDE, a, TIMES), F("{0} {1} {2} {3} 100", a, TIMES, t, DIVIDE)] : [p + "%", a + "%", 100 - p + "%"];
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var options = [];
    for (var i = 0; i < 3; i++) {
      options.push(k === 1 ? { word: vals[pos[i]], wide: true } : { num: vals[pos[i]], wide: true });
    }
    return { kind: "pick", prompt: k === 1 ? prompt + " " + T("Which calculation is right?") : prompt, options: options, left: options[0], right: options[1], pick: pos.indexOf(0), say: say };
  }

  function pctChange(less) {
    var MINUS = "\u2212";
    var k = rand(0, 3);
    var p;
    var t;
    var inc;
    var r;
    var off;
    var all;
    do {
      p = [10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90][rand(0, 10)];
      t = rand(1, 10) * 20;
      inc = (p * t) / 100;
      r = less ? t - inc : t + inc;
      off = less ? t - p : t + p;
      all = p + " " + t + " " + inc + " " + r + " " + off;
    } while (inc % 1 !== 0 || inc === p || off === inc || r === p || r === inc || off <= 0 || (/6/.test(all) && /7/.test(all)));
    var say = F("{0}% of {1} is {2}, and {1} {3} {2} = {4}.", p, t, inc, less ? MINUS : "+", r);
    var prompt = F(less ? "What is {0} decreased by {1}%?" : "What is {0} increased by {1}%?", t, p);
    if (k === 3) {
      return { kind: "number", prompt: prompt, layout: "eq", terms: [{ box: true }], answer: r, say: say };
    }
    var vals = k === 1 ? [inc, p, r] : [r, inc, off];
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var options = [];
    for (var i = 0; i < 3; i++) {
      options.push({ num: vals[pos[i]], wide: true });
    }
    var step = F(less ? "{0} is decreased by {1}%. How much is the decrease?" : "{0} is increased by {1}%. How much is the increase?", t, p);
    return { kind: "pick", prompt: k === 1 ? step : prompt, options: options, left: options[0], right: options[1], pick: pos.indexOf(0), say: say };
  }

  function pctRings(v) {
    var a = ((v - 100) * 3.6 * Math.PI) / 180;
    return '<svg class="lv-pct-ring" viewBox="0 0 324 160" width="280" height="138" aria-hidden="true" focusable="false"><circle class="lv-pct-on" cx="80" cy="80" r="60" stroke-width="22"/><circle class="lv-pct-base" cx="244" cy="80" r="60" stroke-width="22"/><path class="lv-pct-on" stroke-width="22" d="M244 20A60 60 0 ' + (v - 100 > 50 ? 1 : 0) + " 1 " + (244 + 60 * Math.sin(a)).toFixed(1) + " " + (80 - 60 * Math.cos(a)).toFixed(1) + '"/></svg>';
  }

  function pctOver() {
    var k = rand(0, 3);
    var p;
    var n;
    var r;
    var vals;
    var all;
    if (k === 1) {
      p = [120, 130, 140, 150, 160, 175, 180, 190][rand(0, 7)];
      vals = [p + "%", p - 100 + "%", "100%"];
    } else {
      do {
        p = [110, 120, 125, 150, 175, 200, 250, 300][rand(0, 7)];
        n = rand(1, 10) * 20;
        r = (p * n) / 100;
        vals = [r, n, r - n === n ? r * 10 : r - n];
        all = p + " " + n + " " + vals.join(" ");
      } while (r % 1 !== 0 || (/6/.test(all) && /7/.test(all)));
    }
    var say = k === 1 ? F("One full circle is 100%, and the second circle is {0}% green. 100% + {0}% = {1}%.", p - 100, p) : F("{0}% of {1} = {0} {2} {1} {3} 100 = {4}.", p, n, "\u00d7", DIVIDE, r);
    if (k === 3) {
      return { kind: "number", prompt: F("What is {0}% of {1}?", p, n), layout: "eq", terms: [{ box: true }], answer: r, say: say };
    }
    var order = [0, 1, 2];
    var pos = [];
    while (order.length) {
      pos.push(patTake(order));
    }
    var options = [];
    for (var i = 0; i < 3; i++) {
      options.push({ num: vals[pos[i]], wide: true });
    }
    var task = { kind: "pick", prompt: F("What is {0}% of {1}?", p, n), options: options, left: options[0], right: options[1], pick: pos.indexOf(0), say: say };
    if (k === 1) {
      task.prompt = "How many percent is green?";
      task.row = pctRings(p);
      task.rowAlt = F("Two circles. The first is all green. The second is {0}% green.", p - 100);
    }
    return task;
  }

  function makePercentages(level) {
    if (level === 9) {
      return pctOver();
    }
    if (level === 7 || level === 8) {
      return pctChange(level === 8);
    }
    if (level === 6) {
      return pctWhat();
    }
    if (level === 5) {
      return pctOf();
    }
    if (level === 4) {
      return pctCommon();
    }
    if (level === 3) {
      return pctForms();
    }
    if (level === 2) {
      return pctLeft();
    }
    var k = rand(0, 5);
    var v;
    if (k < 4) {
      v = rand(1, 9) * 10;
      var vals = pctThree(v);
      var options = [];
      for (var i = 0; i < 3; i++) {
        options.push(k < 2 ? { pct: vals[i] } : { num: vals[i] + "%", wide: true });
      }
      var pick = vals.indexOf(v);
      if (k < 2) {
        return { kind: "pick", prompt: F("Which circle shows {0}%?", v), options: options, left: options[0], right: options[1], pick: pick, say: F("{0}% means {0} out of 100.", v) };
      }
      return { kind: "pick", prompt: "How much of the circle is green?", row: pctRing(v), rowAlt: F("A circle where {0}% is green.", v), options: options, left: options[0], right: options[1], pick: pick, say: F("{0}% of the circle is green.", v) };
    }
    do {
      v = rand(1, 99);
    } while (/6/.test(String(v)) && /7/.test(String(v)));
    return { kind: "number", prompt: F("What percent is {0} out of 100?", v), layout: "eq", terms: [{ box: true }, { unit: "%" }], answer: v, say: F("Percent means per hundred, so {0} out of 100 is {0}%.", v) };
  }

  function makeAlgebra(level) {
    var X = "What is x?";
    var MINUS = "\u2212";
    var a;
    var b;
    var c;
    var x;
    var t;
    if (level === 1) {
      x = rand(1, 9);
      a = rand(1, 9);
      t = rand(0, 2);
      var miss = t === 0 ? [{ n: a }, { op: "+" }, { box: true }, { op: "=" }, { n: a + x }] : t === 1 ? [{ box: true }, { op: "+" }, { n: a }, { op: "=" }, { n: a + x }] : [{ n: a + x }, { op: MINUS }, { box: true }, { op: "=" }, { n: a }];
      return { kind: "number", prompt: "What number is missing?", layout: "eq", terms: miss, answer: x };
    }
    if (level === 2 || level === 8 || level === 9) {
      var lo = level === 2 ? 1 : 11;
      var hi = level === 2 ? 9 : 49;
      x = rand(lo, hi);
      a = rand(lo, hi);
      t = level === 9 ? 2 : level === 8 ? rand(0, 1) : rand(0, 2);
      if (t === 2) {
        return { kind: "number", prompt: X, layout: "solve", terms: [{ x: 1 }, { op: MINUS }, { n: a }, { op: "=" }, { n: x }], answer: a + x };
      }
      return { kind: "number", prompt: X, layout: "solve", terms: t === 0 ? [{ x: 1 }, { op: "+" }, { n: a }, { op: "=" }, { n: a + x }] : [{ n: a }, { op: "+" }, { x: 1 }, { op: "=" }, { n: a + x }], answer: x };
    }
    if (level === 3) {
      x = rand(1, 9);
      a = rand(1, 9);
      t = rand(0, 2);
      if (t === 2) {
        return { kind: "number", prompt: X, layout: "solve", terms: [{ n: x }, { op: "=" }, { x: 1 }, { op: MINUS }, { n: a }], answer: a + x };
      }
      return { kind: "number", prompt: X, layout: "solve", terms: t === 0 ? [{ n: a + x }, { op: "=" }, { x: 1 }, { op: "+" }, { n: a }] : [{ n: a + x }, { op: "=" }, { n: a }, { op: "+" }, { x: 1 }], answer: x };
    }
    if (level === 4) {
      if (rand(0, 4) < 2) {
        a = rand(2, 4);
        var xs = [];
        for (var k = 0; k < a; k++) {
          if (k) {
            xs.push({ op: "+" });
          }
          xs.push({ x: 1 });
        }
        return { kind: "number", prompt: "How many x's are there?", layout: "eq", terms: xs.concat([{ op: "=" }, { boxx: true }]), answer: a };
      }
      do {
        a = rand(1, 5);
        b = rand(1, 5);
      } while (a + b > 9 || a + b < 3);
      return { kind: "number", prompt: "How many x's are there?", layout: "eq", terms: [{ x: a }, { op: "+" }, { x: b }, { op: "=" }, { boxx: true }], answer: a + b };
    }
    if (level === 5) {
      x = rand(1, 9);
      a = rand(2, 5);
      b = rand(1, 9);
      if (rand(0, 1)) {
        return { kind: "number", prompt: "What is the value?", layout: "expr", given: x, terms: [{ x: a }, { op: "=" }, { box: true }], answer: a * x };
      }
      return { kind: "number", prompt: "What is the value?", layout: "expr", given: x, terms: [{ x: 1 }, { op: "+" }, { n: b }, { op: "=" }, { box: true }], answer: x + b };
    }
    if (level === 6) {
      if (rand(0, 1)) {
        x = rand(4, 15);
        b = rand(1, x - 1);
        return { kind: "number", prompt: "What is the value?", layout: "expr", given: x, terms: [{ x: 1 }, { op: MINUS }, { n: b }, { op: "=" }, { box: true }], answer: x - b };
      }
      x = rand(1, 9);
      b = rand(x + 1, 15);
      return { kind: "number", prompt: "What is the value?", layout: "expr", given: x, terms: [{ n: b }, { op: MINUS }, { x: 1 }, { op: "=" }, { box: true }], answer: b - x };
    }
    if (level === 7) {
      x = rand(1, 9);
      a = rand(2, 5);
      b = rand(1, 9);
      t = rand(2, 3);
      if (t === 3 && a * x <= b) {
        t = 2;
      }
      var expr = t === 0 ? [{ x: 1 }, { op: "+" }, { n: b }] : t === 1 ? [{ x: a }] : [{ x: a }, { op: t === 2 ? "+" : MINUS }, { n: b }];
      var value = t === 0 ? x + b : t === 1 ? a * x : t === 2 ? a * x + b : a * x - b;
      return { kind: "number", prompt: "What is the value?", layout: "expr", given: x, terms: expr.concat([{ op: "=" }, { box: true }]), answer: value };
    }
    if (level === 10) {
      a = rand(2, 9);
      x = rand(2, 12);
      return { kind: "number", prompt: X, layout: "solve", terms: [{ x: a }, { op: "=" }, { n: a * x }], answer: x };
    }
    if (level === 11) {
      a = rand(2, 9);
      b = rand(2, 10);
      return { kind: "number", prompt: X, layout: "solve", terms: [{ x: 1 }, { op: DIVIDE }, { n: a }, { op: "=" }, { n: b }], answer: a * b };
    }
    if (level === 13) {
      a = rand(2, 5);
      x = rand(1, 10);
      b = rand(1, 10);
      if (rand(0, 1) && a * x > b) {
        return { kind: "number", prompt: X, layout: "solve", terms: [{ x: a }, { op: MINUS }, { n: b }, { op: "=" }, { n: a * x - b }], answer: x };
      }
      return { kind: "number", prompt: X, layout: "solve", terms: [{ x: a }, { op: "+" }, { n: b }, { op: "=" }, { n: a * x + b }], answer: x };
    }
    if (level === 14) {
      a = rand(2, 5);
      c = rand(1, a - 1);
      x = rand(1, 10);
      b = rand(1, 9);
      return { kind: "number", prompt: X, layout: "solve", terms: [{ x: a }, { op: "+" }, { n: b }, { op: "=" }, { x: c }, { op: "+" }, { n: (a - c) * x + b }], answer: x };
    }
    a = rand(1, 20);
    b = rand(2, 9);
    return { kind: "number", prompt: "What number comes next?", layout: "pattern", seq: [a, a + b, a + 2 * b, a + 3 * b], answer: a + 4 * b };
  }

  var GEO_ASK = {
    circle: "Which shape is a circle?",
    triangle: "Which shape is a triangle?",
    square: "Which shape is a square?",
    rectangle: "Which shape is a rectangle?",
    pentagon: "Which shape is a pentagon?",
    hexagon: "Which shape is a hexagon?",
    octagon: "Which shape is an octagon?",
    cube: "Which shape is a cube?",
    cuboid: "Which shape is a cuboid?",
    cylinder: "Which shape is a cylinder?",
    sphere: "Which shape is a sphere?",
    cone: "Which shape is a cone?",
    pyramid: "Which shape is a pyramid?"
  };

  var GEO_SAY = {
    circle: "A circle is round and has no corners.",
    triangle: "A triangle has 3 sides.",
    square: "A square has 4 sides of the same length.",
    rectangle: "A rectangle has 4 sides: two long and two short.",
    pentagon: "A pentagon has 5 sides.",
    hexagon: "A hexagon has 6 sides.",
    octagon: "An octagon has 8 sides.",
    cube: "A cube is like a box where every side is a square.",
    cuboid: "A cuboid is shaped like a box.",
    cylinder: "A cylinder has a circle at each end.",
    sphere: "A sphere is round like a ball.",
    cone: "A cone has a circle at the bottom and a point at the top.",
    pyramid: "A pyramid has a flat bottom and a point at the top."
  };

  var GEO_DESC = {
    circle: "a round shape with no corners",
    triangle: "a shape with 3 sides",
    square: "a shape with 4 sides of the same length",
    rectangle: "a shape with 4 sides, two long and two short",
    pentagon: "a shape with 5 sides",
    hexagon: "a shape with 6 sides",
    octagon: "a shape with 8 sides",
    cube: "a box where every side is a square",
    cuboid: "a long box",
    cylinder: "a solid with a circle at each end",
    sphere: "a solid that is round like a ball",
    cone: "a solid with a round bottom and a point",
    pyramid: "a solid with a square bottom and a point"
  };

  function geoR(v) {
    return Math.round(v * 10) / 10;
  }

  function geoPts(list) {
    var out = [];
    for (var i = 0; i < list.length; i++) {
      out.push(geoR(list[i][0]) + " " + geoR(list[i][1]));
    }
    return out.join(" ");
  }

  function geoReg(n, r, rot) {
    var list = [];
    for (var i = 0; i < n; i++) {
      var a = ((rot + (360 * i) / n) * Math.PI) / 180;
      list.push([60 + r * Math.cos(a), 60 + r * Math.sin(a)]);
    }
    return list;
  }

  function geoAt(x, y, deg, r) {
    var a = (deg * Math.PI) / 180;
    return [x + r * Math.cos(a), y - r * Math.sin(a)];
  }

  function geoSvg(inner, w, h, vw, vh) {
    return '<svg class="lv-geo" viewBox="0 0 ' + vw + " " + vh + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  function geoPoly(list, cls) {
    return '<polygon class="' + (cls || "lv-geo-shape") + '" points="' + geoPts(list) + '"/>';
  }

  function geoLine(a, b, cls) {
    return '<path class="' + cls + '" d="M' + geoPts([a]) + "L" + geoPts([b]) + '"/>';
  }

  function geoText(x, y, text, cls) {
    return '<text class="lv-geo-txt' + (cls ? " " + cls : "") + '" x="' + geoR(x) + '" y="' + geoR(y) + '">' + text + "</text>";
  }

  var GEO_TRI = [
    [[60, 14], [108, 100], [12, 100]],
    [[22, 16], [22, 100], [104, 100]],
    [[36, 18], [110, 100], [10, 84]]
  ];

  function geoBox(f, t, s, fill) {
    var cls = "lv-geo-solid";
    return geoPoly(t, cls + " lv-geo-top") + geoPoly(s, cls + " lv-geo-side") + geoPoly(f, cls + (fill ? " " + fill : " lv-geo-front"));
  }

  function geoShape(name, rot) {
    var s;
    var w;
    var h;
    if (name === "circle") {
      return '<circle class="lv-geo-shape" cx="60" cy="60" r="48"/>';
    }
    if (name === "triangle") {
      return geoPoly(GEO_TRI[rand(0, 2)]);
    }
    if (name === "square") {
      s = rand(36, 46);
      return geoPoly([[60 - s, 60 - s], [60 + s, 60 - s], [60 + s, 60 + s], [60 - s, 60 + s]]);
    }
    if (name === "rectangle") {
      w = rand(48, 54);
      h = rand(22, 30);
      if (!rand(0, 3)) {
        s = w;
        w = h;
        h = s;
      }
      return geoPoly([[60 - w, 60 - h], [60 + w, 60 - h], [60 + w, 60 + h], [60 - w, 60 + h]]);
    }
    if (name === "cube") {
      return geoBox([[20, 46], [78, 46], [78, 104], [20, 104]], [[20, 46], [42, 24], [100, 24], [78, 46]], [[78, 46], [100, 24], [100, 82], [78, 104]]);
    }
    if (name === "cuboid") {
      return geoBox([[8, 56], [88, 56], [88, 100], [8, 100]], [[8, 56], [30, 34], [110, 34], [88, 56]], [[88, 56], [110, 34], [110, 78], [88, 100]]);
    }
    if (name === "cylinder") {
      return '<path class="lv-geo-solid lv-geo-front" d="M26 28V92A34 10 0 0 0 94 92V28Z"/><ellipse class="lv-geo-solid lv-geo-top" cx="60" cy="28" rx="34" ry="10"/>';
    }
    if (name === "sphere") {
      return '<circle class="lv-geo-solid lv-geo-front" cx="60" cy="60" r="46"/><path class="lv-geo-edge" d="M14 60A46 12 0 0 0 106 60"/><path class="lv-geo-hidden" d="M14 60A46 12 0 0 1 106 60"/>';
    }
    if (name === "cone") {
      return '<path class="lv-geo-solid lv-geo-front" d="M60 12L100 96A40 11 0 0 1 20 96Z"/><path class="lv-geo-hidden" d="M20 96A40 11 0 0 1 100 96"/>';
    }
    if (name === "pyramid") {
      return '<path class="lv-geo-hidden" d="M14 100L38 80L106 80M38 80L60 14"/>' + geoPoly([[84, 100], [106, 80], [60, 14]], "lv-geo-solid lv-geo-side") + geoPoly([[14, 100], [84, 100], [60, 14]], "lv-geo-solid lv-geo-front");
    }
    var n = name === "pentagon" ? 5 : name === "hexagon" ? 6 : 8;
    return geoPoly(geoReg(n, 48, rot === undefined ? (n === 8 ? -67.5 : -90) : rot));
  }

  function geoPick(name, other, extra) {
    var first = rand(0, 1);
    var right = { shape: geoShape(name, extra), label: GEO_DESC[name] };
    var wrong = { shape: geoShape(other, extra), label: GEO_DESC[other] };
    return { kind: "pick", prompt: GEO_ASK[name], left: first ? wrong : right, right: first ? right : wrong, pick: first ? 1 : 0, say: T(GEO_SAY[name]) };
  }

  function geoOther(list, name, not) {
    var other;
    do {
      other = list[rand(0, list.length - 1)];
    } while (other === name || other === not);
    return other;
  }

  function geoAngle(deg, base) {
    var mid = base + deg / 2;
    var k = (50 * Math.cos((deg * Math.PI) / 360)) / 2;
    var v = geoAt(60, 60, mid + 180, k);
    return '<path class="lv-geo-ray" d="M' + geoPts([geoAt(v[0], v[1], base, 50), v, geoAt(v[0], v[1], base + deg, 50)]) + '"/>';
  }

  function geoSplit(whole, part, askFirst) {
    var v = whole === 90 ? [24, 104] : [80, 100];
    var len = whole === 90 ? 96 : 70;
    var html = whole === 90 ? geoLine(v, [144, 104], "lv-geo-ray") + geoLine(v, [24, 8], "lv-geo-ray") + '<path class="lv-geo-mark" d="M24 92H36V104"/>' : geoLine([8, 100], [152, 100], "lv-geo-ray");
    html += geoLine(v, geoAt(v[0], v[1], part, len), "lv-geo-ray");
    var r = whole === 90 ? 26 : 24;
    var p = geoAt(v[0], v[1], part, r);
    html += '<path class="lv-geo-arc" d="M' + geoPts([[v[0] + r, v[1]]]) + "A" + r + " " + r + " 0 0 0 " + geoPts([p]) + '"/>';
    html += '<path class="lv-geo-arc" d="M' + geoPts([p]) + "A" + r + " " + r + " 0 0 0 " + geoPts([geoAt(v[0], v[1], whole, r)]) + '"/>';
    var other = whole - part;
    var at1 = geoAt(v[0], v[1], part / 2, part < 40 ? 54 : 44);
    var at2 = geoAt(v[0], v[1], part + other / 2, other < 40 ? 54 : 44);
    html += geoText(at1[0], at1[1], askFirst ? "?" : part + "\u00b0", askFirst ? "lv-geo-q" : "");
    html += geoText(at2[0], at2[1], askFirst ? other + "\u00b0" : "?", askFirst ? "" : "lv-geo-q");
    return html;
  }

  function geoGrid(x0, y0, cols, rows, c) {
    var d = "";
    for (var i = 0; i <= cols; i++) {
      d += "M" + (x0 + i * c) + " " + y0 + "V" + (y0 + rows * c);
    }
    for (var j = 0; j <= rows; j++) {
      d += "M" + x0 + " " + (y0 + j * c) + "H" + (x0 + cols * c);
    }
    return '<path class="lv-geo-grid" d="' + d + '"/>';
  }

  function geoRectFig(w, h, labels) {
    var s = Math.min(110 / w, 76 / h);
    var x0 = 80 - (w * s) / 2;
    var y0 = 60 - (h * s) / 2;
    var html = geoPoly([[x0, y0], [x0 + w * s, y0], [x0 + w * s, y0 + h * s], [x0, y0 + h * s]]);
    if (labels.top) {
      html += geoText(80, y0 - 9, labels.top);
    }
    if (labels.bottom) {
      html += geoText(80, y0 + h * s + 10, labels.bottom);
    }
    if (labels.left) {
      html += geoText(x0 - 4, 60, labels.left, "lv-geo-end");
    }
    if (labels.right) {
      html += geoText(x0 + w * s + 4, 60, labels.right, "lv-geo-start");
    }
    return html;
  }

  function geoBlocks(l, w, h) {
    var s = Math.min(112 / (l + 0.45 * w), 84 / (h + 0.45 * w));
    var dx = 0.45 * s;
    var x0 = 80 - (l * s + w * dx) / 2;
    var y0 = 60 + (h * s + w * dx) / 2;
    var html = "";
    for (var k = 0; k < h; k++) {
      for (var j = w - 1; j >= 0; j--) {
        for (var i = 0; i < l; i++) {
          var x = x0 + i * s + j * dx;
          var y = y0 - k * s - j * dx;
          html += geoBox([[x, y - s], [x + s, y - s], [x + s, y], [x, y]], [[x, y - s], [x + dx, y - s - dx], [x + s + dx, y - s - dx], [x + s, y - s]], [[x + s, y - s], [x + s + dx, y - s - dx], [x + s + dx, y - dx], [x + s, y]], "lv-geo-cube");
        }
      }
    }
    return { svg: '<g class="lv-geo-blocks">' + html + "</g>", x0: x0, y0: y0, s: s, dx: dx };
  }

  function makeGeometry(level) {
    var i;
    var n;
    var a;
    var b;
    var c;
    var w;
    var h;
    if (level === 1) {
      var flat = ["circle", "triangle", "square", "rectangle"];
      n = flat[rand(0, 3)];
      return geoPick(n, geoOther(flat, n, n === "rectangle" ? "square" : ""));
    }
    if (level === 2) {
      n = rand(3, 6);
      var pts = [];
      var start = rand(0, 359);
      for (i = 0; i < n; i++) {
        pts.push(geoAt(60, 60, start + (360 * i) / n + rand(-8, 8), rand(42, 50)));
      }
      a = rand(0, 1);
      return { kind: "number", prompt: a ? "How many sides?" : "How many corners?", layout: "pic", pic: geoSvg(geoPoly(pts), 200, 200, 120, 120), alt: T("A shape with straight sides"), terms: [{ box: true }, { unit: a ? "sides" : "corners" }], answer: n, say: F(a ? "The shape has {0} sides." : "The shape has {0} corners.", n) };
    }
    if (level === 3) {
      var many = ["pentagon", "hexagon", "octagon"];
      n = many[rand(0, 2)];
      return geoPick(n, geoOther(many.concat(["square"]), n, ""), rand(0, 11) * 30);
    }
    if (level === 4) {
      a = rand(0, 1) ? rand(7, 14) * 5 : rand(22, 30) * 5;
      b = rand(0, 23) * 15;
      c = rand(0, 1);
      var right = { shape: geoAngle(90, b), label: "an angle like the corner of a square" };
      var wrong = { shape: geoAngle(a, rand(0, 23) * 15), label: a < 90 ? "an angle narrower than the corner of a square" : "an angle wider than the corner of a square" };
      return { kind: "pick", prompt: "Which angle is a right angle?", left: c ? wrong : right, right: c ? right : wrong, pick: c, say: T("A right angle is like the corner of a square.") };
    }
    if (level === 5) {
      w = rand(0, 1) ? 180 : 90;
      a = w === 90 ? rand(3, 6) * 10 : rand(3, 15) * 10;
      b = rand(0, 1);
      return { kind: "number", prompt: "What is the missing angle?", layout: "pic", pic: geoSvg(geoSplit(w, a, b), 240, 180, 160, 120), alt: F(w === 90 ? "A right angle split into two angles. One of them is {0} degrees." : "A straight line split into two angles. One of them is {0} degrees.", b ? w - a : a), terms: [{ box: true }, { unit: "\u00b0" }], answer: b ? a : w - a, say: F("{0}\u00b0 + {1}\u00b0 = {2}\u00b0.", a, w - a, w) };
    }
    if (level === 6) {
      var sym = [
        { shape: [[10, 32], [110, 32], [110, 88], [10, 88]], good: [[[60, 18], [60, 102]], [[0, 60], [120, 60]]], bad: [[[4, 26], [116, 94]], [[38, 18], [38, 102]]] },
        { shape: [[60, 12], [106, 100], [14, 100]], good: [[[60, 4], [60, 110]]], bad: [[[2, 66], [118, 66]], [[20, 20], [100, 100]]] },
        { shape: [[22, 56], [60, 18], [98, 56], [98, 106], [22, 106]], good: [[[60, 8], [60, 114]]], bad: [[[8, 72], [112, 72]], [[40, 8], [40, 114]]] }
      ];
      var pick = sym[rand(0, 2)];
      var good = pick.good[rand(0, pick.good.length - 1)];
      var bad = pick.bad[rand(0, pick.bad.length - 1)];
      var dir = function (line) {
        return line[0][0] === line[1][0] ? (line[0][0] === 60 ? "a shape with a dashed line from top to bottom through the middle" : "a shape with a dashed line from top to bottom, left of the middle") : line[0][1] === line[1][1] ? (line[0][1] === 60 ? "a shape with a dashed line from left to right through the middle" : "a shape with a dashed line from left to right") : "a shape with a slanted dashed line";
      };
      c = rand(0, 1);
      var yes = { shape: geoPoly(pick.shape) + geoLine(good[0], good[1], "lv-geo-dash"), label: dir(good) };
      var no = { shape: geoPoly(pick.shape) + geoLine(bad[0], bad[1], "lv-geo-dash"), label: dir(bad) };
      return { kind: "pick", prompt: "Which dashed line is a line of symmetry?", left: c ? no : yes, right: c ? yes : no, pick: c, say: T("On a line of symmetry, the two halves match when you fold the shape.") };
    }
    if (level === 7) {
      if (rand(0, 3)) {
        do {
          w = rand(3, 9);
          h = rand(2, 6);
        } while (w === h);
        return { kind: "number", prompt: "What is the perimeter?", layout: "pic", pic: geoSvg(geoRectFig(w, h, { top: w, bottom: w, left: h, right: h }), 240, 180, 160, 120), alt: F("A rectangle with sides {0}, {1}, {0} and {1}.", w, h), terms: [{ box: true }], answer: 2 * (w + h), say: F("{0} + {1} + {0} + {1} = {2}.", w, h, 2 * (w + h)) };
      }
      do {
        a = rand(3, 9);
        b = rand(3, 9);
        c = rand(3, 9);
      } while (a + b <= c || a + c <= b || b + c <= a);
      var tri = [[80, 14], [138, 102], [22, 102]];
      return { kind: "number", prompt: "What is the perimeter?", layout: "pic", pic: geoSvg(geoPoly(tri) + geoText(119, 50, a, "lv-geo-start") + geoText(80, 114, b) + geoText(41, 50, c, "lv-geo-end"), 240, 180, 160, 120), alt: F("A triangle with sides {0}, {1} and {2}.", a, b, c), terms: [{ box: true }], answer: a + b + c, say: F("{0} + {1} + {2} = {3}.", a, b, c, a + b + c) };
    }
    if (level === 8) {
      w = rand(3, 6);
      h = rand(2, 4);
      var cut = rand(0, 2) ? [rand(1, w - 2), rand(1, h - 1)] : [0, 0];
      var cell = Math.min(128 / (w + 2), 96 / (h + 2));
      var gx = 80 - ((w + 2) * cell) / 2;
      var gy = 60 - ((h + 2) * cell) / 2;
      var x0 = gx + cell;
      var y0 = gy + cell;
      var area = '<path class="lv-geo-area" d="M' + geoPts([[x0, y0], [x0 + (w - cut[0]) * cell, y0], [x0 + (w - cut[0]) * cell, y0 + cut[1] * cell], [x0 + w * cell, y0 + cut[1] * cell], [x0 + w * cell, y0 + h * cell], [x0, y0 + h * cell]]) + 'Z"/>';
      n = w * h - cut[0] * cut[1];
      return { kind: "number", prompt: "What is the area?", layout: "pic", pic: geoSvg(area + geoGrid(gx, gy, w + 2, h + 2, cell) + area.replace("lv-geo-area", "lv-geo-outline"), 240, 180, 160, 120), alt: cut[0] ? F("A rectangle on a grid, {0} squares long and {1} squares high, with a corner of {2} by {3} squares cut away.", w, h, cut[0], cut[1]) : F("A rectangle on a grid, {0} squares long and {1} squares high.", w, h), terms: [{ box: true }, { unit: "squares" }], answer: n, say: F("The shape covers {0} squares.", n) };
    }
    if (level === 9) {
      do {
        w = rand(2, 9);
        h = rand(2, 9);
      } while (w === h);
      return { kind: "number", prompt: "What is the area?", layout: "pic", pic: geoSvg(geoRectFig(w, h, { bottom: w + " cm", right: h + " cm" }), 240, 180, 160, 120), alt: F("A rectangle, {0} cm long and {1} cm high.", w, h), terms: [{ box: true }, { unit: "cm\u00b2" }], answer: w * h, say: F("{0} \u00d7 {1} = {2} cm\u00b2.", w, h, w * h) };
    }
    if (level === 10) {
      do {
        w = rand(2, 10);
        h = rand(2, 10);
      } while ((w * h) % 2);
      var ts = Math.min(110 / w, 84 / h);
      var tx = 80 - (w * ts) / 2;
      var ty = 60 + (h * ts) / 2;
      var triPic = geoPoly([[tx, ty], [tx, ty - h * ts], [tx + w * ts, ty]]) + '<path class="lv-geo-mark" d="M' + geoPts([[tx, ty - 10], [tx + 10, ty - 10], [tx + 10, ty]]) + '"/>' + geoText(tx + (w * ts) / 2, ty + 10, w + " cm") + geoText(tx - 4, ty - (h * ts) / 2, h + " cm", "lv-geo-end");
      return { kind: "number", prompt: "What is the area?", layout: "pic", pic: geoSvg(triPic, 240, 180, 160, 120), alt: F("A triangle with a right angle. The two sides at the right angle are {0} cm and {1} cm.", w, h), terms: [{ box: true }, { unit: "cm\u00b2" }], answer: (w * h) / 2, say: F("{0} \u00d7 {1} = {2}, and {2} " + DIVIDE + " 2 = {3} cm\u00b2.", w, h, w * h, (w * h) / 2) };
    }
    if (level === 11) {
      a = rand(2, 12);
      b = rand(0, 1);
      var circ = '<circle class="lv-geo-shape" cx="80" cy="60" r="48"/>' + geoLine(b ? [80, 60] : [32, 60], [128, 60], "lv-geo-meas") + '<circle class="lv-geo-dot" cx="80" cy="60" r="3.5"/>' + geoText(b ? 104 : 80, 50, (b ? a : 2 * a) + " cm");
      return { kind: "number", prompt: b ? "What is the diameter?" : "What is the radius?", layout: "pic", pic: geoSvg(circ, 240, 180, 160, 120), alt: F(b ? "A circle with a radius of {0} cm." : "A circle with a diameter of {0} cm.", b ? a : 2 * a), terms: [{ box: true }, { unit: "cm" }], answer: b ? 2 * a : a, say: b ? F("The diameter is 2 \u00d7 {0} = {1} cm.", a, 2 * a) : F("The radius is {0} " + DIVIDE + " 2 = {1} cm.", 2 * a, a) };
    }
    if (level === 12) {
      var solids = ["cube", "cuboid", "cylinder", "sphere", "cone", "pyramid"];
      n = solids[rand(0, 5)];
      return geoPick(n, geoOther(solids, n, n === "cuboid" ? "cube" : ""));
    }
    w = rand(2, 4);
    h = rand(2, 3);
    c = rand(2, 3);
    var blocks = geoBlocks(w, c, h);
    var lab = geoText(blocks.x0 + (w * blocks.s) / 2, blocks.y0 + 10, w + " cm") + geoText(blocks.x0 - 4, blocks.y0 - (h * blocks.s) / 2, h + " cm", "lv-geo-end") + geoText(blocks.x0 + w * blocks.s + (c * blocks.dx) / 2 + 6, blocks.y0 - (c * blocks.dx) / 2 + 4, c + " cm", "lv-geo-start");
    return { kind: "number", prompt: "What is the volume?", layout: "pic", pic: geoSvg(blocks.svg + lab, 240, 180, 160, 120), alt: F("A box made of cubes: {0} cm long, {1} cm wide and {2} cm high.", w, c, h), terms: [{ box: true }, { unit: "cm\u00b3" }], answer: w * c * h, say: F("{0} \u00d7 {1} \u00d7 {2} = {3} cm\u00b3.", w, c, h, w * c * h) };
  }

  function makeFractions(level) {
    var a;
    var b;
    var c;
    var d;
    var m;
    if (level === 1) {
      return pieChoice(1, 2, [pieSide(2, 1, true), pieSide(3, 1), pieSide(4, 1), pieSide(2, 2)]);
    }
    if (level === 2) {
      a = rand(1, 3);
      return pieChoice(a, 4, [pieSide(4, other(a, 1, 3)), pieSide(4, a, true), pieSide(a < 3 ? 3 : 5, a)]);
    }
    if (level === 3) {
      a = rand(1, 2);
      return pieChoice(a, 3, [pieSide(3, 3 - a), pieSide(3, a, true), pieSide(a === 1 ? 2 : 4, a)]);
    }
    if (level === 4) {
      do {
        b = rand(2, 8);
        a = rand(1, b - 1);
      } while (b === 7 && a === 6);
      return { kind: "number", prompt: "What fraction is colored?", layout: "pie", pie: pieSide(b, a, false), frac: true, terms: [{ boxFrac: true }], answer: a, answer2: b };
    }
    if (level === 5) {
      b = rand(2, 4);
      m = rand(2, b === 4 ? 4 : 5);
      do {
        a = rand(0, 2) ? 1 : rand(1, b - 1);
      } while (gcd(a, b) !== 1);
      return { kind: "number", prompt: "What number is missing?", layout: "eq", frac: true, terms: [{ fr: [a, b] }, { word: "of" }, { n: b * m }, { op: "=" }, { box: true }], answer: a * m };
    }
    if (level === 6) {
      do {
        b = rand(2, 5);
        a = rand(1, b - 1);
      } while (gcd(a, b) !== 1);
      m = rand(2, 4);
      return { kind: "number", prompt: "What number is missing?", layout: "eq", frac: true, terms: [{ fr: [a, b] }, { op: "=" }, { boxOver: b * m }], answer: a * m };
    }
    if (level === 7) {
      do {
        b = rand(2, 6);
        a = rand(1, b - 1);
      } while (gcd(a, b) !== 1);
      m = rand(2, b <= 3 ? 4 : 3);
      return { kind: "number", prompt: "What is the simplest form?", layout: "eq", frac: true, terms: [{ fr: [a * m, b * m] }, { op: "=" }, { boxFrac: true }], answer: a, answer2: b };
    }
    if (level === 8) {
      b = rand(2, 5);
      c = rand(1, 2);
      a = rand(1, b - 1);
      return { kind: "number", prompt: "What is it as a mixed number?", layout: "eq", frac: true, terms: [{ fr: [c * b + a, b] }, { op: "=" }, { mixed: b }], answer: c, answer2: a };
    }
    if (level === 9 || level === 11) {
      d = rand(3, 9);
      if (level === 9) {
        a = rand(1, d - 2);
        b = rand(1, d - 1 - a);
        return { kind: "number", prompt: "What is the sum?", layout: "eq", frac: true, terms: [{ fr: [a, d] }, { op: "+" }, { fr: [b, d] }, { op: "=" }, { boxOver: d }], answer: a + b };
      }
      a = rand(2, d - 1);
      b = rand(1, a - 1);
      return { kind: "number", prompt: "What is the difference?", layout: "eq", frac: true, terms: [{ fr: [a, d] }, { op: "\u2212" }, { fr: [b, d] }, { op: "=" }, { boxOver: d }], answer: a - b };
    }
    if (level === 10 || level === 12) {
      var small;
      var big;
      var f;
      do {
        small = rand(2, 4);
        big = small * (small === 4 ? 2 : rand(2, 3));
        f = big / small;
        a = rand(1, small - 1);
        c = rand(1, big - 1);
        d = level === 10 ? a * f + c : Math.abs(a * f - c);
      } while (gcd(a, small) !== 1 || gcd(c, big) !== 1 || d < 1 || d >= big || gcd(d, big) !== 1);
      var x = { fr: [a, small] };
      var y = { fr: [c, big] };
      if (level === 10) {
        var flip = rand(0, 1);
        return { kind: "number", prompt: "What is the sum?", layout: "eq", frac: true, terms: [flip ? y : x, { op: "+" }, flip ? x : y, { op: "=" }, { boxOver: big }], answer: d };
      }
      var more = a * f > c;
      return { kind: "number", prompt: "What is the difference?", layout: "eq", frac: true, terms: [more ? x : y, { op: "\u2212" }, more ? y : x, { op: "=" }, { boxOver: big }], answer: d };
    }
    if (level === 13) {
      do {
        a = rand(1, 2);
        b = rand(2, 5);
        c = rand(1, 2);
        d = rand(2, 5);
      } while (a >= b || c >= d || gcd(a, b) !== 1 || gcd(c, d) !== 1 || gcd(a * c, b * d) !== 1);
      return { kind: "number", prompt: "What is the product?", layout: "eq", frac: true, terms: [{ fr: [a, b] }, { op: "\u00d7" }, { fr: [c, d] }, { op: "=" }, { boxFrac: true }], answer: a * c, answer2: b * d };
    }
    var kind = rand(0, 3);
    b = [10, 2, 5, 4][kind];
    a = kind === 0 ? rand(1, 9) : kind === 1 ? 1 : kind === 2 ? rand(1, 4) : rand(0, 1) ? 1 : 3;
    return { kind: "number", prompt: "What is it as a decimal number?", layout: "eq", frac: true, terms: [{ fr: [a, b] }, { op: "=" }, { box: true }], answer: a / b, dec: b === 4 ? 2 : true };
  }

  function facGcd(a, b) {
    while (b) {
      var t = a % b;
      a = b;
      b = t;
    }
    return a;
  }

  function facPrime(n) {
    if (n < 2) {
      return false;
    }
    for (var i = 2; i * i <= n; i++) {
      if (n % i === 0) {
        return false;
      }
    }
    return true;
  }

  function facDigitSum(n) {
    var sum = 0;
    while (n > 0) {
      sum += n % 10;
      n = Math.floor(n / 10);
    }
    return sum;
  }

  function facYesNo(prompt, yes, say) {
    return { kind: "pick", prompt: prompt, left: { word: "Yes" }, right: { word: "No" }, pick: yes ? 0 : 1, say: say };
  }

  function facPick(prompt, good, bad, say) {
    var first = rand(0, 1);
    return { kind: "pick", prompt: prompt, left: { num: first ? bad : good }, right: { num: first ? good : bad }, pick: first ? 1 : 0, say: say };
  }

  function makeFactors(level) {
    var TIMES = "\u00d7";
    var PAIRS = [[2, 3], [2, 5], [3, 4], [4, 6], [3, 5], [4, 10], [6, 8], [6, 9], [4, 5], [3, 9]];
    var COMMON = [[12, 18], [8, 12], [16, 24], [12, 20], [18, 24], [10, 15], [20, 30], [14, 21], [24, 36], [15, 25]];
    var a;
    var b;
    var n;
    var s;
    var k;
    var f;
    var g;
    var l;
    var yes;
    var list;
    var bad;
    var pair;
    if (level === 1) {
      do {
        s = rand(2, 9);
        k = rand(3, 9);
      } while (s * k === 42);
      yes = rand(0, 1);
      n = s * k + (yes ? 0 : rand(1, s - 1));
      k = Math.floor(n / s);
      return facYesNo(F("Is {0} a multiple of {1}?", n, s), yes, yes ? F("{0} \u00d7 {1} = {2}, so {2} is a multiple of {0}.", s, k, n) : F("Counting in steps of {0} goes from {1} to {2}, so {3} is not a multiple of {0}.", s, k * s, (k + 1) * s, n));
    }
    if (level === 2) {
      do {
        n = [12, 16, 18, 20, 24, 30, 36, 40][rand(0, 7)];
        s = rand(2, 9);
        yes = rand(0, 1);
      } while ((n % s === 0) !== !!yes);
      return facYesNo(F("Is {0} a factor of {1}?", s, n), yes, yes ? F("{0} {3} {1} = {2}, remainder 0. So {1} is a factor of {0}.", n, s, n / s, DIVIDE) : F("{0} {3} {1} = {2}, remainder {4}. So {1} is not a factor of {0}.", n, s, Math.floor(n / s), DIVIDE, n % s));
    }
    if (level === 3) {
      pair = PAIRS[rand(0, PAIRS.length - 1)];
      a = pair[0];
      b = pair[1];
      l = (a * b) / facGcd(a, b);
      n = l * rand(1, Math.max(1, Math.floor(60 / l)));
      do {
        f = rand(0, 1) ? a : b;
        bad = f * rand(1, Math.floor(60 / f));
      } while (bad % l === 0 || bad === n);
      return facPick(F("Which is a multiple of both {0} and {1}?", a, b), n, bad, F("{0} is in the {1} times table and in the {2} times table.", n, a, b));
    }
    if (level === 4) {
      pair = PAIRS[rand(0, PAIRS.length - 1)];
      a = pair[rand(0, 1)];
      b = pair[0] + pair[1] - a;
      return numTask(F("What is the lowest common multiple of {0} and {1}?", a, b), ["?"], (a * b) / facGcd(a, b));
    }
    if (level === 5) {
      list = [12, 16, 18, 20, 24, 30, 36, 40, 48];
      n = list[rand(0, list.length - 1)];
      do {
        a = rand(2, n / 2);
      } while (n % a !== 0);
      return numTask("What is the missing factor?", [a, "?", n], n / a, false, TIMES);
    }
    if (level === 6) {
      list = [12, 16, 18, 20, 24, 30, 36];
      n = list[rand(0, list.length - 1)];
      do {
        f = rand(2, n - 1);
      } while (n % f !== 0);
      do {
        bad = rand(2, n - 1);
      } while (n % bad === 0);
      return facPick(F("Which is a factor of {0}?", n), f, bad, F("{0} \u00d7 {1} = {2}, so {0} is a factor of {2}.", f, n / f, n));
    }
    if (level === 11) {
      s = [2, 5, 10][rand(0, 2)];
      yes = rand(0, 1);
      do {
        n = rand(100, 999);
      } while ((n % s === 0) !== !!yes);
      return facYesNo(F("Is {0} divisible by {1}?", n, s), yes, s === 2 ? T("Numbers that are divisible by 2 end in 0, 2, 4, 6 or 8.") : s === 5 ? T("Numbers that are divisible by 5 end in 0 or 5.") : T("Numbers that are divisible by 10 end in 0."));
    }
    if (level === 12) {
      s = rand(0, 1) ? 3 : 9;
      yes = rand(0, 1);
      do {
        n = rand(100, 999);
      } while ((n % s === 0) !== !!yes);
      k = facDigitSum(n);
      return facYesNo(F("Is {0} divisible by {1}?", n, s), yes, yes ? F("The digits of {0} add up to {1}, and {1} is a multiple of {2}.", n, k, s) : F("The digits of {0} add up to {1}, and {1} is not a multiple of {2}.", n, k, s));
    }
    if (level === 7) {
      pair = COMMON[rand(0, COMMON.length - 1)];
      a = pair[0];
      b = pair[1];
      g = facGcd(a, b);
      do {
        f = rand(2, g);
      } while (g % f !== 0);
      do {
        bad = rand(2, b - 1);
      } while ((a % bad === 0) === (b % bad === 0));
      return facPick(F("Which is a factor of both {0} and {1}?", a, b), f, bad, F("{0} is a factor of {1} and of {2}.", f, a, b));
    }
    if (level === 8) {
      pair = COMMON[rand(0, COMMON.length - 1)];
      return numTask(F("What is the greatest common factor of {0} and {1}?", pair[0], pair[1]), ["?"], facGcd(pair[0], pair[1]));
    }
    if (level === 9) {
      do {
        f = rand(2, 47);
      } while (!facPrime(f));
      list = [4, 8, 9, 10, 12, 14, 15, 16, 18, 20, 21, 22, 25, 27, 33, 35, 39, 45, 49];
      k = rand(0, 2);
      if (k === 0) {
        yes = rand(0, 1);
        n = yes ? f : list[rand(0, list.length - 1)];
        s = 2;
        while (n % s) {
          s++;
        }
        return facYesNo(F("Is {0} a prime number?", n), yes, yes ? F("{0} has only two factors: 1 and {0}.", n) : F("{0} = {1} {3} {2}, so {0} is not a prime number.", n, s, n / s, TIMES));
      }
      if (k === 1) {
        return facPick("Which one is a prime number?", f, list[rand(0, list.length - 1)], F("{0} has only two factors: 1 and {0}.", f));
      }
      l = rand(3, 4);
      var many = [];
      while (many.length < l - 1) {
        a = list[rand(0, list.length - 1)];
        if (many.indexOf(a) < 0) {
          many.push(a);
        }
      }
      s = rand(0, l - 1);
      many.splice(s, 0, f);
      var choices = [];
      for (var c = 0; c < l; c++) {
        choices.push({ num: many[c] });
      }
      return { kind: "pick", prompt: "Which one is a prime number?", options: choices, left: choices[0], right: choices[1], pick: s, say: F("{0} has only two factors: 1 and {0}.", f) };
    }
    a = rand(2, 5);
    if (rand(0, 1)) {
      var square = numTask("What square number is this?", [a, a, "?"], a * a, false, TIMES);
      square.layout = "array";
      square.a = a;
      square.b = a;
      return square;
    }
    a = rand(6, 10);
    return numTask("What square number is this?", [a, a, "?"], a * a, false, TIMES);
  }

  var PAT_COLORS = ["red", "blue", "green", "yellow"];
  var PAT_SHAPES = ["circle", "square", "triangle", "diamond"];
  var PAT_DIRS = { 0: "up", 90: "right", 180: "down", 270: "left" };
  var PAT_TURN = { arrow: ["lv-pat-arrow", "M60 14L98 56H72V104H48V56H22Z"], house: ["lv-pat-house", "M60 12L104 52H94V108H68V82H52V108H26V52H16Z"], ell: ["lv-pat-ell", "M28 12H56V76H96V108H28Z"] };
  var PAT_KINDS = ["arrow", "house", "ell"];
  var PAT_NOUN = { arrow: "an arrow", house: "a house", ell: "an L shape" };
  var PAT_WORD = { arrow: "arrow", house: "house", ell: "L shape" };

  function patShape(kind, color) {
    var cls = ' class="lv-pat-' + color + '"';
    if (kind === "square") {
      return "<rect" + cls + ' x="18" y="18" width="84" height="84" rx="6"/>';
    }
    if (kind === "triangle") {
      return "<path" + cls + ' d="M60 12L108 100H12Z"/>';
    }
    if (kind === "diamond") {
      return "<path" + cls + ' d="M60 10L106 60L60 110L14 60Z"/>';
    }
    if (PAT_TURN[kind]) {
      return '<path class="' + PAT_TURN[kind][0] + '" transform="rotate(' + color + ' 60 60)" d="' + PAT_TURN[kind][1] + '"/>';
    }
    return "<circle" + cls + ' cx="60" cy="60" r="44"/>';
  }

  function patPic(inner, size) {
    return '<svg class="lv-pat-pic" viewBox="0 0 120 120" width="' + size + '" height="' + size + '" aria-hidden="true" focusable="false">' + inner + "</svg>";
  }

  function patName(item) {
    return PAT_TURN[item[0]] ? F("{0} pointing {1}", T(PAT_NOUN[item[0]]), T(PAT_DIRS[item[1]])) : item[0] === "circle" ? T(item[1]) : T(item[1] === "blue" ? item[0] : item[1] + " " + item[0]);
  }

  function patRowTask(prompt, items, good, bad, say) {
    var html = "";
    var names = [];
    for (var i = 0; i < items.length; i++) {
      html += patPic(patShape(items[i][0], items[i][1]), 48);
      names.push(patName(items[i]));
    }
    html += '<span class="lv-pat-next"><span class="lv-pat-qm">?</span></span>';
    var first = rand(0, 1);
    var g = { pat: patShape(good[0], good[1]), label: patName(good) };
    var b = { pat: patShape(bad[0], bad[1]), label: patName(bad) };
    return { kind: "pick", prompt: prompt, row: html, rowAlt: names.join(", ") + ", " + T("and then what?"), left: first ? b : g, right: first ? g : b, pick: first ? 1 : 0, say: say };
  }

  function patTowers(counts) {
    var max = 0;
    var i;
    for (i = 0; i < counts.length; i++) {
      max = Math.max(max, counts[i]);
    }
    var h = 24 + 22 * max;
    var w = 20 + 40 * (counts.length + 1);
    var html = "";
    for (i = 0; i < counts.length; i++) {
      for (var k = 0; k < counts[i]; k++) {
        html += '<circle class="lv-pat-dot" cx="' + (40 + 40 * i) + '" cy="' + (h - 16 - 22 * k) + '" r="8"/>';
      }
    }
    var x = 40 + 40 * counts.length;
    html += '<rect class="lv-pat-qbox" x="' + (x - 16) + '" y="' + (h - 52) + '" width="32" height="40" rx="8"/><text class="lv-pat-qtext" x="' + x + '" y="' + (h - 24) + '" text-anchor="middle">?</text>';
    return '<svg class="lv-pat-towers" viewBox="0 0 ' + w + " " + h + '" width="' + w + '" height="' + h + '" aria-hidden="true" focusable="false">' + html + "</svg>";
  }

  function patSeq(seq, answer, gap) {
    var task = { kind: "number", prompt: gap === undefined ? "What number comes next?" : "What number is missing?", layout: "pattern", seq: seq, answer: answer };
    if (gap !== undefined) {
      task.gap = gap;
    }
    return task;
  }

  function patTake(list) {
    return list.splice(rand(0, list.length - 1), 1)[0];
  }

  var PAT_A = { circle: "a circle", square: "a square", triangle: "a triangle", diamond: "a diamond" };

  function patGridTask() {
    var byColor = rand(0, 1) === 1;
    var shapes = PAT_SHAPES.slice();
    var colors = PAT_COLORS.slice();
    var one = patTake(shapes);
    var set = [];
    var i;
    for (i = 0; i < 3; i++) {
      set.push(byColor ? [one, patTake(colors)] : [i ? patTake(shapes) : one, patTake(colors)]);
    }
    var d = rand(1, 2);
    var hole = rand(0, 8);
    var grid = [];
    for (i = 0; i < 9; i++) {
      grid.push(set[((i % 3) + d * Math.floor(i / 3)) % 3]);
    }
    var good = grid[hole];
    var say = byColor ? F("Each row has one {0}, one {1} and one {2} {3}, so the {4} {3} is missing.", T(set[0][1]), T(set[1][1]), T(set[2][1]), T(one), T(good[1])) : F("Each row has {0}, {1} and {2}, so the {3} is missing.", T(PAT_A[set[0][0]]), T(PAT_A[set[1][0]]), T(PAT_A[set[2][0]]), T(good[0]));
    return patGridPick(grid, hole, set, say);
  }

  function patFull(item) {
    return F("{0} {1}", T(item[1]), T(item[0]));
  }

  function patGridPick(grid, hole, picks, say) {
    var cells = "";
    var rows = [];
    var names = [];
    for (var i = 0; i < 9; i++) {
      cells += i === hole ? '<span class="lv-pat-cell lv-pat-hole">?</span>' : '<span class="lv-pat-cell">' + patPic(patShape(grid[i][0], grid[i][1]), 44) + "</span>";
      names.push(i === hole ? T("a missing one") : patFull(grid[i]));
      if (i % 3 === 2) {
        rows.push(F("Row {0}: {1}.", (i + 1) / 3, names.join(", ")));
        names = [];
      }
    }
    var options = [];
    var pick = 0;
    var order = [0, 1, 2];
    while (order.length) {
      var k = patTake(order);
      if (picks[k][0] === grid[hole][0] && picks[k][1] === grid[hole][1]) {
        pick = options.length;
      }
      options.push({ pat: patShape(picks[k][0], picks[k][1]), label: patFull(picks[k]) });
    }
    return { kind: "pick", prompt: "Which one is missing?", row: '<div class="lv-pat-cells lv-pat-shapes">' + cells + "</div>", rowCls: "lv-pat-grid", rowAlt: rows.join(" "), options: options, left: options[0], right: options[1], pick: pick, say: say };
  }

  function makePatterns(level) {
    var a;
    var b;
    var s;
    var i;
    var list;
    if (level === 1 || level === 2) {
      var types = level === 1 ? ["AB", "ABC", "AAB"] : ["AB", "ABC", "ABB", "AAB"];
      var type = types[rand(0, types.length - 1)];
      var pool = (level === 1 ? PAT_COLORS : PAT_SHAPES).slice();
      var x = patTake(pool);
      var y = patTake(pool);
      var z = patTake(pool);
      var unit = type === "AB" ? [x, y] : type === "ABC" ? [x, y, z] : type === "AAB" ? [x, x, y] : [x, y, y];
      var token = function (t) {
        return level === 1 ? ["circle", t] : [t, "blue"];
      };
      var items = [];
      for (i = 0; i < 5; i++) {
        items.push(token(unit[i % unit.length]));
      }
      var next = unit[5 % unit.length];
      var wrong = next === x ? (type === "AB" || type === "AAB" ? y : z) : x;
      var parts = [];
      for (i = 0; i < unit.length; i++) {
        parts.push(patName(token(unit[i])));
      }
      return patRowTask(level === 1 ? "Which color comes next?" : "Which shape comes next?", items, token(next), token(wrong), F("The part {0} repeats.", parts.join(", ")));
    }
    if (level === 3) {
      a = rand(1, 3);
      s = rand(1, 2);
      list = [a, a + s, a + 2 * s];
      return { kind: "number", prompt: "How many dots come next?", layout: "pic", pic: patTowers(list), alt: F("Towers of {0}, {1} and {2} dots, and then a question mark.", list[0], list[1], list[2]), terms: [{ box: true }], answer: a + 3 * s };
    }
    if (level === 4) {
      s = rand(2, 9);
      a = rand(1, 20);
      return patSeq([a, a + s, a + 2 * s, a + 3 * s], a + 4 * s);
    }
    if (level === 5) {
      s = rand(2, 9);
      a = rand(0, 10) + 4 * s;
      return patSeq([a, a - s, a - 2 * s, a - 3 * s], a - 4 * s);
    }
    if (level === 6) {
      s = rand(2, 9);
      a = rand(1, 20);
      list = [a, a + s, a + 2 * s, a + 3 * s, a + 4 * s];
      i = rand(1, 3);
      b = list.splice(i, 1)[0];
      return patSeq(list, b, i);
    }
    if (level === 7) {
      a = rand(1, 5);
      return rand(0, 1) ? patSeq([a, 2 * a, 4 * a, 8 * a], 16 * a) : patSeq([16 * a, 8 * a, 4 * a, 2 * a], a);
    }
    if (level === 8) {
      a = rand(1, 5);
      s = rand(1, 3);
      return patSeq([a, a + s, a + 2 * s + 1, a + 3 * s + 3], a + 4 * s + 6);
    }
    if (level === 9) {
      do {
        a = rand(1, 4);
        s = rand(1, 2);
        list = [a, a + s, a + 2 * s];
      } while (list.indexOf(6) >= 0 && list.indexOf(7) >= 0);
      b = [2, 5, 10][rand(0, 2)];
      return patSeq([a, b, a + s, 2 * b, a + 2 * s], 3 * b);
    }
    if (level === 10) {
      a = rand(1, 7);
      list = [a * a, (a + 1) * (a + 1), (a + 2) * (a + 2), (a + 3) * (a + 3), (a + 4) * (a + 4)];
      if (rand(0, 1)) {
        b = list.pop();
        return patSeq(list, b);
      }
      i = rand(1, 3);
      b = list.splice(i, 1)[0];
      return patSeq(list, b, i);
    }
    if (level === 11) {
      a = rand(1, 5);
      b = rand(1, 6);
      list = [a, b, a + b, a + 2 * b, 2 * a + 3 * b, 3 * a + 5 * b];
      if (list.indexOf(6) >= 0 && list.indexOf(7) >= 0) {
        return makePatterns(11);
      }
      if (rand(0, 1)) {
        b = list.pop();
        return patSeq(list, b);
      }
      i = rand(2, 4);
      b = list.splice(i, 1)[0];
      return patSeq(list, b, i);
    }
    if (level === 12) {
      var rule = rand(0, 3);
      var good = [];
      var odd;
      var fits = function (n) {
        return rule === 0 ? n % 2 === 0 : rule === 1 ? n % 2 === 1 : rule === 2 ? n % 5 === 0 : n % 10 === 0;
      };
      while (good.length < 3) {
        a = rule === 2 ? 5 * rand(1, 10) : rule === 3 ? 10 * rand(1, 9) : rand(2, 40);
        if (fits(a) && good.indexOf(a) < 0) {
          good.push(a);
        }
      }
      do {
        odd = rule === 3 ? 5 * rand(1, 19) : rand(2, 40);
      } while (fits(odd) || good.indexOf(odd) >= 0);
      i = rand(0, 3);
      good.splice(i, 0, odd);
      if (good.indexOf(6) >= 0 && good.indexOf(7) >= 0) {
        return makePatterns(12);
      }
      var options = [];
      for (var o = 0; o < 4; o++) {
        options.push({ num: good[o] });
      }
      return { kind: "pick", prompt: "Which number does not belong?", options: options, left: options[0], right: options[1], pick: i, say: [T("All the other numbers are even."), T("All the other numbers are odd."), T("All the other numbers are in the 5 times table."), T("All the other numbers are in the 10 times table.")][rule] };
    }
    if (level === 13) {
      var kind = PAT_KINDS[rand(0, 2)];
      a = rand(0, 3) * 90;
      s = rand(0, 1) ? 90 : 270;
      list = [];
      for (i = 0; i < 3; i++) {
        list.push([kind, (a + i * s) % 360]);
      }
      b = (a + 3 * s) % 360;
      return patRowTask("Which one comes next?", list, [kind, b], [kind, (b + (rand(0, 1) ? 180 : s)) % 360], F(s === 90 ? "The {0} turns a quarter turn to the right each time." : "The {0} turns a quarter turn to the left each time.", T(PAT_WORD[kind])));
    }
    if (level === 14) {
      var form = PAT_KINDS[rand(0, 2)];
      a = rand(0, 3) * 90;
      s = [90, 180, 270][rand(0, 2)];
      list = [];
      for (i = 0; i < 3; i++) {
        list.push([form, (a + i * s) % 360]);
      }
      b = (a + 3 * s) % 360;
      var others = [(b + 90) % 360, (b + 180) % 360, (b + 270) % 360];
      others.splice(rand(0, 2), 1);
      var turn = patRowTask("Which one comes next?", list, [form, b], [form, others[0]], F(s === 180 ? "The {0} turns 2 quarter turns, a half turn, each time." : s === 90 ? "The {0} turns 1 quarter turn to the right each time." : "The {0} turns 1 quarter turn to the left each time.", T(PAT_WORD[form])));
      var picks = [{ pat: patShape(form, b), label: patName([form, b]) }, { pat: patShape(form, others[0]), label: patName([form, others[0]]) }, { pat: patShape(form, others[1]), label: patName([form, others[1]]) }];
      var good = picks[0];
      for (i = picks.length - 1; i > 0; i--) {
        var j = rand(0, i);
        var tmp = picks[i];
        picks[i] = picks[j];
        picks[j] = tmp;
      }
      turn.options = picks;
      turn.left = picks[0];
      turn.right = picks[1];
      turn.pick = picks.indexOf(good);
      return turn;
    }
    if (level === 16) {
      return patGridTask();
    }
    var grid = [];
    var rows = rand(0, 1);
    s = rand(2, 5);
    for (i = 0; i < 3; i++) {
      do {
        a = rand(1, 9);
        b = rows ? rand(1, 9) : a + s;
        list = [a, b, rows ? a + b : a + 2 * s];
      } while (list.indexOf(6) >= 0 && list.indexOf(7) >= 0);
      grid.push(list[0], list[1], list[2]);
    }
    i = rand(6, 8);
    var answer = grid[i];
    grid[i] = null;
    return { kind: "number", prompt: "What number is missing?", layout: "grid", grid: grid, answer: answer };
  }

  function makeCompare(level) {
    var a;
    var b;
    var c;
    if (level === 1) {
      a = rand(1, 5);
      return { kind: "pick", left: pile(a), right: pile(other(a, 1, 5)) };
    }
    if (level === 2) {
      a = rand(1, 10);
      return { kind: "pick", left: pile(a, true), right: pile(other(a, 1, 10), true) };
    }
    if (level === 3) {
      a = rand(0, 10);
      return { kind: "pick", left: num(a), right: num(other(a, 0, 10)) };
    }
    if (level === 4) {
      a = rand(1, 8);
      return { kind: "sign", left: pile(a), right: pile(rand(0, 3) === 0 ? a : other(a, 1, 8)) };
    }
    if (level === 5) {
      a = rand(1, 10);
      return { kind: "sign", left: pile(a, true), right: pile(rand(0, 3) === 0 ? a : other(a, 1, 10), true) };
    }
    if (level === 6) {
      a = rand(0, 20);
      return { kind: "sign", left: num(a), right: num(rand(0, 4) === 0 ? a : other(a, 0, 20)) };
    }
    if (level === 7) {
      a = rand(10, 99);
      c = rand(0, 4);
      if (c === 0) {
        b = a;
      } else if (c === 1 && a % 10 !== 0 && a % 11 !== 0) {
        b = (a % 10) * 10 + Math.floor(a / 10);
      } else if (c === 2) {
        b = 10 * Math.floor(a / 10) + other(a % 10, 0, 9);
      } else {
        b = other(a, 10, 99);
      }
      return { kind: "sign", left: num(a), right: num(b) };
    }
    if (level === 8) {
      a = rand(1, 9);
      b = rand(1, 10 - a);
      return { kind: "sign", left: expr(a, "+", b), right: num(rand(0, 3) === 0 ? a + b : near(a + b, 0)) };
    }
    if (level === 9) {
      a = rand(1, 8);
      b = rand(1, 9 - a);
      c = rand(0, 2) === 0 ? a + b : Math.min(10, near(a + b, 2));
      var first = rand(1, c - 1);
      if (first === a && c === a + b) {
        first = b;
      }
      return { kind: "sign", left: expr(a, "+", b), right: expr(first, "+", c - first) };
    }
    if (level === 10) {
      a = rand(3, 10);
      b = rand(1, a - 1);
      return { kind: "sign", left: expr(a, "-", b), right: num(rand(0, 3) === 0 ? a - b : near(a - b, 0)) };
    }
    if (level === 11) {
      c = rand(3, 9);
      a = rand(1, c - 1);
      return { kind: "sign", left: frac(a, c), right: frac(rand(0, 4) === 0 ? a : other(a, 1, c - 1), c) };
    }
    if (level === 12) {
      a = rand(1, 3);
      b = rand(a + 1, 9);
      return { kind: "sign", left: frac(a, b), right: frac(a, rand(0, 5) === 0 ? b : other(b, a + 1, 9)) };
    }
    var left;
    var rightFrac;
    if (rand(0, 4) === 0) {
      b = rand(2, 5);
      a = rand(1, b - 1);
      c = rand(2, Math.floor(10 / b));
      left = frac(a, b);
      rightFrac = frac(a * c, b * c);
    } else {
      b = rand(2, 10);
      c = other(b, 2, 10);
      left = frac(rand(1, b - 1), b);
      rightFrac = frac(rand(1, c - 1), c);
    }
    return rand(0, 1) ? { kind: "sign", left: left, right: rightFrac } : { kind: "sign", left: rightFrac, right: left };
  }

  function fresh(level) {
    var task = makeTask(level);
    for (var i = 0; i < 10 && play && play.task && JSON.stringify(task) === JSON.stringify(play.task); i++) {
      task = makeTask(level);
    }
    return task;
  }

  function ratio(side) {
    if (side.pile !== undefined) {
      return [side.pile, 1];
    }
    if (side.num !== undefined) {
      return [side.num, 1];
    }
    if (side.d !== undefined) {
      return [side.n, side.d];
    }
    return [side.op === "+" ? side.a + side.b : side.a - side.b, 1];
  }

  function compare(left, right) {
    var x = ratio(left);
    var y = ratio(right);
    var p = x[0] * y[1];
    var q = y[0] * x[1];
    return p > q ? ">" : p < q ? "<" : "=";
  }

  function words(side) {
    if (side.word) {
      return T(side.word);
    }
    if (side.pile !== undefined) {
      return side.pile + (side.pile === 1 ? T(" diamond") : T(" diamonds"));
    }
    if (side.num !== undefined) {
      return String(side.num);
    }
    if (side.d !== undefined) {
      return side.n + T(" over ") + side.d;
    }
    return side.a + (side.op === "+" ? T(" plus ") : T(" minus ")) + side.b;
  }

  function diamonds(n, size, gone) {
    var html = "";
    size = size || 24;
    for (var i = 0; i < n; i++) {
      var off = i >= n - (gone || 0);
      html += '<svg class="math-obj lv-gem lv-c-' + play.gem + (off ? " is-gone" : "") + '" width="' + size + '" height="' + size + '" viewBox="0 0 24 24" style="animation-delay:' + i * 40 + 'ms" aria-hidden="true" focusable="false"><use xlink:href="#lv-diamond"></use>' + (off ? '<path class="math-cross" d="M5 5L19 19M19 5L5 19"/>' : "") + "</svg>";
    }
    return html;
  }

  function sideHtml(side) {
    if (side.pile !== undefined) {
      return '<span class="lv-side-group" role="img" aria-label="' + words(side) + '"><span class="math-side math-pile lv-pile-big">' + diamonds(side.pile) + "</span>" + (side.count ? '<span class="lv-count" aria-hidden="true">' + side.pile + "</span>" : "") + "</span>";
    }
    if (side.num !== undefined) {
      return '<span class="math-side math-side-num' + (String(side.num).indexOf(".") >= 0 ? " lv-side-dec" : "") + '">' + side.num + "</span>";
    }
    if (side.d !== undefined) {
      return '<span class="math-side lv-frac-big" role="img" aria-label="' + words(side) + '"><span aria-hidden="true">' + side.n + '</span><span aria-hidden="true">' + side.d + "</span></span>";
    }
    return '<span class="math-side math-side-expr">' + side.a + '<span class="math-op">' + (side.op === "+" ? "+" : "&minus;") + "</span>" + side.b + "</span>";
  }

  function pickHtml(side, i) {
    if (side.word) {
      return '<button type="button" class="math-choice lv-pick-word' + (side.wide ? " lv-pick-wide" : "") + '" data-pick="' + i + '">' + T(side.word) + "</button>";
    }
    if (side.pat) {
      return '<button type="button" class="math-choice lv-pick-geo lv-pick-pat" data-pick="' + i + '" aria-label="' + side.label + '">' + patPic(side.pat, 96) + "</button>";
    }
    if (side.shape) {
      return '<button type="button" class="math-choice lv-pick-geo" data-pick="' + i + '" aria-label="' + T(side.label) + '">' + geoSvg(side.shape, 120, 120, 120, 120) + "</button>";
    }
    if (side.line !== undefined) {
      return '<button type="button" class="math-choice lv-pick-bar" data-pick="' + i + '" aria-label="' + F("A dot {0} steps after 0", side.line) + '">' + decLine(0, side.line, true) + "</button>";
    }
    if (side.pie) {
      return '<button type="button" class="math-choice lv-pick-pie" data-pick="' + i + '" aria-label="' + pieWords(side) + '">' + pieSvg(side.pie, side.on) + "</button>";
    }
    if (side.pct !== undefined) {
      return '<button type="button" class="math-choice lv-pick-pie" data-pick="' + i + '" aria-label="' + F("A circle with {0}% green", side.pct) + '">' + pctRing(side.pct, true) + "</button>";
    }
    if (side.d !== undefined) {
      return '<button type="button" class="math-choice lv-pick-frac" data-pick="' + i + '" aria-label="' + words(side) + '"><span class="lv-frac-big" aria-hidden="true"><span>' + side.n + "</span><span>" + side.d + "</span></span></button>";
    }
    var inner = side.pile !== undefined ? '<span class="lv-pick-objs">' + diamonds(side.pile) + "</span>" + (side.count ? '<span class="lv-count">' + side.pile + "</span>" : "") : String(side.num);
    return '<button type="button" class="math-choice' + (side.pile !== undefined ? " lv-pick-pile" : "") + (side.wide ? " lv-pick-wide lv-pick-num" : "") + '" data-pick="' + i + '" aria-label="' + words(side) + '">' + inner + "</button>";
  }

  function signsHtml() {
    var html = '<div class="math-signs">';
    var signs = [">", "=", "<"];
    for (var i = 0; i < signs.length; i++) {
      html += '<button type="button" class="math-sign-btn" data-sign="' + SIGN_HTML[signs[i]] + '" aria-label="' + SIGN_LABELS[signs[i]] + '">' + SIGN_HTML[signs[i]] + "</button>";
    }
    return html + "</div>";
  }

  function answerText(task) {
    return task.dec && !(task.trim && task.answer % 1 === 0) ? task.answer.toFixed(task.dec === 2 ? 2 : 1) : String(task.answer);
  }

  function boxHtml(extra) {
    return '<span class="math-answer lv-answer' + (extra || "") + '" id="' + PRE + '-answer"></span>';
  }

  function termHtml(t) {
    if (t.unit) {
      return '<span class="math-op lv-unit' + (t.unit === "\u00b0" ? " lv-unit-deg" : "") + '">' + T(t.unit) + "</span>";
    }
    if (t.op) {
      return '<span class="math-op">' + t.op + "</span>";
    }
    if (t.word) {
      return '<span class="math-op lv-op-word">' + T(t.word) + "</span>";
    }
    if (t.box === 2) {
      return '<span class="math-term"><span class="math-answer lv-answer" id="' + PRE + '-answer2"></span></span>';
    }
    if (t.box) {
      return '<span class="math-term">' + boxHtml() + "</span>";
    }
    if (t.boxx) {
      return '<span class="math-term lv-boxx">' + boxHtml() + '<span class="math-term-num">x</span></span>';
    }
    if (t.boxFrac) {
      return '<span class="math-term"><span class="lv-frac-big"><span>' + boxHtml() + '</span><span><span class="math-answer lv-answer" id="' + PRE + '-answer2"></span></span></span></span>';
    }
    if (t.mixed) {
      return '<span class="math-term lv-mixed">' + boxHtml() + '<span class="lv-frac-big"><span><span class="math-answer lv-answer" id="' + PRE + '-answer2"></span></span><span>' + t.mixed + "</span></span></span>";
    }
    if (t.fr) {
      return '<span class="math-term"><span class="lv-frac-big" role="img" aria-label="' + t.fr[0] + " over " + t.fr[1] + '"><span aria-hidden="true">' + t.fr[0] + '</span><span aria-hidden="true">' + t.fr[1] + "</span></span></span>";
    }
    if (t.boxOver) {
      return '<span class="math-term"><span class="lv-frac-big"><span>' + boxHtml() + "</span><span>" + t.boxOver + "</span></span></span>";
    }
    if (t.x) {
      return '<span class="math-term"><span class="math-term-num">' + (t.x === 1 ? "" : t.x) + "x</span></span>";
    }
    return '<span class="math-term"><span class="math-term-num">' + DEC(t.n) + "</span>" + (t.pile ? '<span class="lv-term-pile" role="img" aria-label="' + words({ pile: t.n }) + (t.gone ? ", " + t.gone + T(" taken away") : "") + '">' + diamonds(t.n, 18, t.gone) + "</span>" : "") + "</span>";
  }

  function hubHtml(task) {
    var spots = task.parts.length === 3 ? [[136, 36], [49, 186], [223, 186]] : [[65, 65], [207, 65], [65, 207], [207, 207]];
    var lines = "";
    var circles = "";
    for (var i = 0; i < task.parts.length; i++) {
      lines += "M136 136L" + spots[i][0] + " " + spots[i][1];
      circles += '<span class="lv-hub-part" style="left:' + (spots[i][0] - 36) + "px;top:" + (spots[i][1] - 36) + 'px">' + task.parts[i] + "</span>";
    }
    return '<div class="lv-hub lv-hub-' + task.parts.length + '"><svg class="lv-hub-lines" viewBox="0 0 272 272" aria-hidden="true" focusable="false"><path d="' + lines + '"/></svg>' + circles + '<span class="lv-hub-whole math-answer" id="' + PRE + '-answer"></span></div>';
  }

  function numberHtml(task) {
    if (task.layout === "pic") {
      return '<div class="lv-geo-task" role="img" aria-label="' + task.alt + '">' + task.pic + "</div>" + eqHtml(task);
    }
    if (task.layout === "pie") {
      return '<div class="lv-pie-task" role="img" aria-label="' + pieWords(task.pie) + '">' + pieSvg(task.pie.pie, task.pie.on) + "</div>" + eqHtml(task);
    }
    if (task.layout === "hub") {
      return hubHtml(task);
    }
    if (task.layout === "piles") {
      return '<div class="lv-piles">' + sideHtml({ pile: task.a }) + sideHtml({ pile: task.b }) + '</div><div class="lv-answer-row">' + boxHtml() + "</div>";
    }
    if (task.layout === "groups") {
      var groups = "";
      for (var g = 0; g < task.a; g++) {
        groups += '<span class="lv-side-group"><span class="math-side math-pile lv-group">' + diamonds(task.b, 18) + '</span><span class="lv-count" aria-hidden="true">' + task.b + "</span></span>";
      }
      return '<div class="lv-piles lv-groups" role="img" aria-label="' + F("{0} groups of {1} diamonds", task.a, task.b) + '">' + groups + "</div>" + eqHtml(task);
    }
    if (task.layout === "array") {
      var rows = "";
      for (var r = 0; r < task.a; r++) {
        rows += '<span class="lv-array-row">' + diamonds(task.b, 20) + "</span>";
      }
      return '<div class="lv-array-wrap"><span class="lv-array-box" role="img" aria-label="' + F("{0} rows of {1} diamonds", task.a, task.b) + '">' + rows + "</span></div>" + eqHtml(task);
    }
    if (task.layout === "share") {
      var people = "";
      for (var e = 0; e < task.b; e++) {
        people += '<svg class="lv-person-sm" viewBox="0 0 64 72" focusable="false"><circle cx="32" cy="16" r="13"/><path d="M6 72V58C6 43 18 35 32 35S58 43 58 58V72Z"/></svg>';
      }
      return '<div class="lv-piles lv-share-task" role="img" aria-label="' + F("{0} diamonds shared between {1} people", task.a, task.b) + '"><span class="lv-side-group" aria-hidden="true"><span class="lv-count">' + task.a + '</span><span class="math-side math-pile lv-pile-big">' + diamonds(task.a, 18) + '</span></span><span class="lv-side-group" aria-hidden="true"><span class="lv-count">' + task.b + '</span><span class="lv-share-people">' + people + "</span></span></div>" + eqHtml(task);
    }
    if (task.layout === "makegroups") {
      return '<div class="lv-piles lv-share-task lv-boxes-task" role="img" aria-label="' + F("{0} diamonds, room for {1} in each box", task.a, task.b) + '"><span class="lv-side-group" aria-hidden="true"><span class="lv-count">' + task.a + '</span><span class="math-side math-pile lv-pile-big">' + diamonds(task.a, 18) + '</span></span>' + trayHtml(task.b) + "</div>" + eqHtml(task);
    }
    if (task.layout === "takeaway") {
      return '<div class="lv-piles"><span class="lv-side-group" role="img" aria-label="' + words({ pile: task.a }) + ", " + task.b + T(" taken away") + '"><span class="math-side math-pile lv-pile-big">' + diamonds(task.a, 24, task.b) + '</span></span></div><div class="lv-answer-row">' + boxHtml() + "</div>";
    }
    if (task.layout === "solve") {
      return eqHtml(task) + '<div class="math-eq lv-eq lv-solve">' + termHtml({ x: 1 }) + termHtml({ op: "=" }) + termHtml({ box: true }) + "</div>";
    }
    if (task.layout === "expr") {
      return '<div class="math-eq lv-eq lv-given">' + termHtml({ x: 1 }) + termHtml({ op: "=" }) + termHtml({ n: task.given }) + "</div>" + eqHtml(task);
    }
    if (task.layout === "pattern") {
      var seq = '<div class="math-eq lv-eq lv-pattern">';
      var gap = task.gap === undefined ? task.seq.length : task.gap;
      var v = 0;
      for (var s = 0; s <= task.seq.length; s++) {
        seq += (s === gap ? termHtml({ box: true }) : termHtml({ n: task.seq[v++] })) + (s < task.seq.length ? '<span class="math-op lv-op-comma">,</span>' : "");
      }
      return seq + "</div>";
    }
    if (task.layout === "grid") {
      var cells = "";
      for (var gc = 0; gc < task.grid.length; gc++) {
        cells += '<span class="lv-pat-cell is-' + "abc".charAt(Math.floor(gc / 3)) + '">' + (task.grid[gc] === null ? termHtml({ box: true }) : task.grid[gc]) + "</span>";
      }
      return '<div class="lv-pat-grid lv-pat-task"><div class="lv-pat-cells">' + cells + "</div></div>";
    }
    if (task.layout === "bond") {
      var html = '<div class="math-bond"><svg class="math-bond-lines" viewBox="0 0 240 176" aria-hidden="true" focusable="false"><path d="M120 44L52 140M120 44L188 140"/></svg>';
      var parts = ["whole", "left", "right"];
      for (var i = 0; i < parts.length; i++) {
        html += task.miss === parts[i] ? '<span class="math-bond-' + parts[i] + ' math-answer" id="' + PRE + '-answer"></span>' : '<span class="math-bond-' + parts[i] + '">' + task[parts[i]] + "</span>";
      }
      return html + "</div>";
    }
    return eqHtml(task);
  }

  function trayHtml(size) {
    var w = size * 20 + 8;
    var tray = '<svg viewBox="0 0 ' + w + ' 30" focusable="false"><rect x="1.5" y="1.5" width="' + (w - 3) + '" height="27" rx="8"/>';
    for (var j = 0; j < size; j++) {
      tray += '<circle cx="' + (14 + j * 20) + '" cy="15" r="8"/>';
    }
    tray += "</svg>";
    var html = '<span class="lv-side-group" aria-hidden="true"><span class="lv-count">' + size + '</span><span class="lv-tray-grid" style="--lv-tw:' + Math.round((w * 2) / 3) + 'px">';
    for (var k = 0; k < 8; k++) {
      html += tray;
    }
    return html + "</span></span>";
  }

  function eqHtml(task) {
    var eq = '<div class="math-eq lv-eq' + (task.frac ? " lv-eq-frac" : "") + '">';
    for (var k = 0; k < task.terms.length; k++) {
      eq += termHtml(task.terms[k]);
    }
    return eq + "</div>";
  }

  function columnHtml(task) {
    var n = task.cols;
    var carryRow = '<div class="lv-col-row lv-col-carryrow"><span class="lv-col-sign"></span>';
    var aRow = '<div class="lv-col-row"><span class="lv-col-sign"></span>';
    var sub = task.op === "-";
    var bRow = '<div class="lv-col-row"><span class="lv-col-sign">' + (sub ? "&minus;" : task.op === "*" ? "&times;" : "+") + "</span>";
    var ansRow = '<div class="lv-col-row lv-col-ansrow"><span class="lv-col-sign"></span>';
    for (var i = n - 1; i >= 0; i--) {
      var pt = task.point && i === task.point ? " lv-col-pt" : "";
      carryRow += '<span class="lv-col-cell lv-col-carry" id="' + PRE + '-carry-' + i + '"></span>';
      aRow += sub ? '<span class="lv-col-cell lv-col-top" id="' + PRE + "-top-" + i + '">' + task.da[i] + '<span class="lv-col-strike"></span></span>' : '<span class="lv-col-cell' + pt + '">' + (task.da[i] === null ? "" : task.da[i]) + "</span>";
      bRow += '<span class="lv-col-cell">' + (task.db[i] === null ? "" : task.db[i]) + "</span>";
      ansRow += '<span class="lv-col-cell' + pt + '"><span class="math-answer lv-col-box" id="' + PRE + '-box-' + i + '"></span></span>';
    }
    return '<p class="math-sr">' + task.a + (sub ? T(" minus ") : task.op === "*" ? T(" times ") : T(" plus ")) + task.b + T(task.point ? ". Type the answer one digit at a time, starting from the right." : ". Type the answer one digit at a time, starting with the ones.") + "</p>" +
      '<div class="lv-col" aria-hidden="true" style="width:' + (40 + n * 52) + 'px"><span class="lv-col-hl" id="' + PRE + '-col-hl"></span>' +
      carryRow + "</div>" + aRow + "</div>" + bRow + '</div><span class="lv-col-line"></span>' + ansRow + "</div></div>";
  }

  function ldInt(task) {
    var last = task.digits.length - task.point - 1;
    var count = 0;
    for (var s = 0; s < task.steps.length; s++) {
      if (task.steps[s].end <= last) {
        count++;
      }
    }
    return count;
  }

  function em(v) {
    return Math.round(v * 100) / 100 + "em";
  }

  function ldCell(x, y, text, cls) {
    return '<span class="lv-ld-c' + (cls || "") + '" style="left:' + em(x) + ";top:" + em(y) + '">' + text + "</span>";
  }

  function ldHtml(task) {
    var G = 0.6;
    var H = 1.2;
    var no = (" " + document.documentElement.className + " ").indexOf(" lv-oneline ") >= 0;
    var n = task.digits.length;
    var steps = task.steps;
    var last = n - task.point - 1;
    var qInt = ldInt(task);
    var base = G + n + 0.2;
    var nq = base + 2.4;
    var html = "";
    var i;
    for (i = 0; i < n; i++) {
      html += ldCell(G + i, 0, task.digits.charAt(i), (task.point && i === last ? " lv-ld-pt" + (task.ext ? " lv-ld-ptx" : "") : "") + (task.ext && i > last ? " lv-ld-ext" : ""));
    }
    if (no) {
      html += ldCell(base, 0, ":", " lv-ld-narrow lv-ld-no") + ldCell(base + 0.5, 0, task.b, " lv-ld-no") + ldCell(base + 1.6, 0, "=", " lv-ld-narrow lv-ld-no");
    } else {
      html += ldCell(-1.5, 0, task.b, " lv-ld-en") + '<span class="lv-ld-bracket lv-ld-en" style="width:' + em(G + n) + ";height:" + em(H + 0.15) + '"></span>';
    }
    for (var s = 0; s < steps.length; s++) {
      var st = steps[s];
      var p = String(st.prod);
      var r = String(st.rem);
      var start = st.end - p.length + 1;
      var y = (1 + 2 * s) * H;
      html += '<span class="lv-ld-c' + (no ? " lv-ld-no" : " lv-ld-en") + '" style="left:' + em(no ? nq + s + (task.point && s >= qInt ? 0.3 : 0) : G + st.end) + ";top:" + (no ? "0" : "-1.35em") + '"><span class="math-answer lv-ld-box" id="' + PRE + "-ldbox-" + s + '"></span></span>';
      if (task.simple) {
        html += '<span class="lv-ld-step" id="' + PRE + "-ldstep-" + s + '"></span>';
        continue;
      }
      var part = ldCell(G + start - 0.5, y, "&minus;", " lv-ld-narrow");
      for (i = 0; i < p.length; i++) {
        part += ldCell(G + start + i, y, p.charAt(i));
      }
      part += '<span class="lv-ld-line" style="left:' + em(G + start - 0.5) + ";top:" + em(y + H - 0.08) + ";width:" + em(p.length + 0.5) + '"></span>';
      for (i = 0; i < r.length; i++) {
        part += ldCell(G + st.end - r.length + 1 + i, y + H, r.charAt(i));
      }
      if (s < steps.length - 1) {
        part += ldCell(G + st.end + 1, y + H, task.digits.charAt(st.end + 1));
      }
      html += '<span class="lv-ld-step" id="' + PRE + "-ldstep-" + s + '">' + part + "</span>";
    }
    if (task.point) {
      html += '<span class="lv-ld-qpt' + (no ? " lv-ld-no" : " lv-ld-en") + '" id="' + PRE + '-ldpt" style="left:' + em(no ? nq + qInt - 0.05 : G + last + 0.8) + ";top:" + (no ? "0" : "-1.35em") + '"></span>';
    }
    return '<p class="math-sr">' + task.a + T(" divided by ") + task.b + T(". Type the answer one digit at a time, starting from the left.") + "</p>" +
      '<div class="lv-ld lv-ld-ex" id="' + PRE + '-ld" aria-hidden="true" style="--no-r:' + em(2.8 + steps.length + (task.point ? 0.3 : 0)) + '"><div class="lv-ld-work" style="width:' + em(G + n) + ";height:" + em((task.simple ? 1 : 1 + 2 * steps.length) * H) + '">' + html + "</div></div>";
  }

  function showBorrow(i) {
    var cell = byId("lv-carry-" + i);
    byId("lv-top-" + i).className = "lv-col-cell lv-col-top is-struck";
    cell.textContent = play.cur[i];
    cell.className = "lv-col-cell lv-col-carry";
    void cell.offsetWidth;
    cell.className = "lv-col-cell lv-col-carry is-on";
  }

  function borrowAt(i) {
    play.lent[i] = true;
    play.cur[i + 1] -= 1;
    play.cur[i] += 10;
    showBorrow(i + 1);
    showBorrow(i);
  }

  function markColumn(i) {
    var hl = byId("lv-col-hl");
    var box = byId("lv-box-" + i);
    if (!box) {
      hl.style.display = "none";
      return;
    }
    if (play.task.borrow && play.task.borrow[i] && !play.lent[i]) {
      borrowAt(i);
    }
    hl.style.left = 40 + (play.task.cols - 1 - i) * 52 + "px";
    box.className = "math-answer lv-col-box is-active";
  }

  function revealColumn() {
    var task = play.task;
    for (var j = 0; task.borrow && j < task.cols; j++) {
      if (task.borrow[j] && !play.lent[j]) {
        borrowAt(j);
      }
    }
    for (var i = 0; i < task.cols; i++) {
      var box = byId("lv-box-" + i);
      if (box.className.indexOf("is-filled") < 0) {
        box.textContent = task.ans[i];
        box.className = "math-answer lv-col-box lv-shown";
      }
      if (task.carryIn[i]) {
        byId("lv-carry-" + i).textContent = task.carryIn[i];
      }
    }
    byId("lv-col-hl").style.display = "none";
  }

  function columnKey(key) {
    if (!/^[0-9]$/.test(key)) {
      return;
    }
    var task = play.task;
    var box = byId("lv-box-" + play.col);
    if (play.bad) {
      play.bad = false;
      setFoot(null);
    }
    box.textContent = key;
    if (+key === task.ans[play.col]) {
      box.className = "math-answer lv-col-box is-filled";
      var next = play.col + 1;
      if (next < task.cols && task.carryIn[next]) {
        var carry = byId("lv-carry-" + next);
        carry.textContent = task.carryIn[next];
        carry.className = "lv-col-cell lv-col-carry is-on";
      }
      play.col = next;
      if (next < task.cols) {
        markColumn(next);
        return;
      }
      byId("lv-col-hl").style.display = "none";
      if (play.mode === "check") {
        stopClock();
        play.done = true;
        lockAnswers();
        setFoot("right", "Correct!");
        later(advanceCheck, 600);
        return;
      }
      play.done = true;
      lockAnswers();
      solvedLearn();
      return;
    }
    if (play.mode === "check") {
      stopClock();
      play.done = true;
      lockAnswers();
      box.className = "math-answer lv-col-box lv-bad";
      revealColumn();
      setFoot("wrong", F("Not quite. The answer is {0}.", task.answer));
      say(T("Not quite.") + " " + explain());
      later(function () {
        finishCheck(play.level);
      }, 1600);
      return;
    }
    play.missed = true;
    play.bad = true;
    box.className = "math-answer lv-col-box lv-bad is-shake";
    setFoot("wrong", "Try again!");
    say(T("Try again."));
  }

  function revealLd() {
    var task = play.task;
    for (var s = 0; s < task.steps.length; s++) {
      var box = byId("lv-ldbox-" + s);
      if (box.className.indexOf("is-filled") < 0) {
        box.textContent = task.steps[s].q;
        box.className = "math-answer lv-ld-box lv-shown";
      }
      byId("lv-ldstep-" + s).className = "lv-ld-step is-on";
    }
    var pt = byId("lv-ldpt");
    if (pt && pt.className.indexOf("is-on") < 0) {
      pt.className += " is-on";
    }
    var ld = byId("lv-ld");
    if (task.ext && ld.className.indexOf("is-ext") < 0) {
      ld.className += " is-ext";
    }
  }

  function ldKey(key) {
    if (!/^[0-9]$/.test(key)) {
      return;
    }
    var task = play.task;
    var s = play.step;
    var box = byId("lv-ldbox-" + s);
    if (play.bad) {
      play.bad = false;
      setFoot(null);
    }
    box.textContent = key;
    if (+key === task.steps[s].q) {
      box.className = "math-answer lv-ld-box is-filled";
      byId("lv-ldstep-" + s).className = "lv-ld-step is-on";
      if (task.point && s === play.qInt - 1) {
        byId("lv-ldpt").className += " is-on";
        if (task.ext) {
          byId("lv-ld").className += " is-ext";
        }
      }
      play.step = s + 1;
      if (play.step < task.steps.length) {
        byId("lv-ldbox-" + play.step).className = "math-answer lv-ld-box is-active";
        return;
      }
      play.done = true;
      lockAnswers();
      if (play.mode === "check") {
        stopClock();
        setFoot("right", "Correct!");
        later(advanceCheck, 600);
        return;
      }
      solvedLearn();
      return;
    }
    if (play.mode === "check") {
      stopClock();
      play.done = true;
      lockAnswers();
      box.className = "math-answer lv-ld-box lv-bad";
      revealLd();
      setFoot("wrong", F("Not quite. The answer is {0}.", task.answer));
      say(T("Not quite.") + " " + explain());
      later(function () {
        finishCheck(play.level);
      }, 1600);
      return;
    }
    play.missed = true;
    play.bad = true;
    box.className = "math-answer lv-ld-box lv-bad is-shake";
    setFoot("wrong", "Try again!");
    say(T("Try again."));
  }

  function padHtml(neg) {
    var keys = [7, 8, 9, 4, 5, 6, 1, 2, 3];
    var html = '<div class="math-pad lv-pad">';
    for (var i = 0; i < keys.length; i++) {
      html += '<button type="button" class="math-digit" data-key="' + keys[i] + '">' + keys[i] + "</button>";
    }
    html += '<button type="button" class="math-digit lv-key-del" data-key="del" aria-label="' + T("Delete") + '"><svg width="28" height="28" viewBox="0 0 32 32" aria-hidden="true" focusable="false"><use xlink:href="#lv-i-del"></use></svg></button>';
    html += '<button type="button" class="math-digit" data-key="0">0</button>';
    if (neg) {
      return html + '<button type="button" class="math-digit" data-key="-" aria-label="' + T("Minus") + '">&minus;</button></div>';
    }
    return html + '<button type="button" class="math-digit" data-key="." aria-label="' + T("Decimal point") + '">' + DEC(".") + "</button></div>";
  }

  function numberWords(task) {
    if (task.layout === "piles") {
      return words({ pile: task.a }) + T(" and ") + words({ pile: task.b }) + T(" make ") + task.answer + ".";
    }
    if (task.layout === "groups") {
      return F("{0} groups of {1} make {2}.", task.a, task.b, task.answer);
    }
    if (task.layout === "takeaway") {
      return words({ pile: task.a }) + T(", take away ") + task.b + T(", leaves ") + task.answer + ".";
    }
    if (task.layout === "bond") {
      return task.left + T(" and ") + task.right + T(" make ") + task.whole + ".";
    }
    if (task.layout === "hub") {
      return task.parts.join(T(" plus ")) + T(" equals ") + task.whole + ".";
    }
    if (task.layout === "pattern") {
      var full = task.seq.slice();
      full.splice(task.gap === undefined ? full.length : task.gap, 0, task.answer);
      return full.join(", ") + ".";
    }
    if (task.layout === "grid") {
      var g = task.grid.slice();
      g[g.indexOf(null)] = task.answer;
      return F("Rows: {0}, {1}, {2}. {3}, {4}, {5}. {6}, {7}, {8}.", g[0], g[1], g[2], g[3], g[4], g[5], g[6], g[7], g[8]);
    }
    var out = task.layout === "expr" ? ["x", T("equals"), task.given + ","] : [];
    for (var i = 0; i < task.terms.length; i++) {
      var t = task.terms[i];
      if (t.op) {
        out.push(t.op === "=" ? T("equals") : t.op === "+" ? T("plus") : t.op === "\u00d7" ? T("times") : t.op === DIVIDE ? T("divided by") : T("minus"));
      } else if (t.word) {
        out.push(T(t.word));
      } else if (t.box === 2) {
        out.push(String(task.answer2));
      } else if (t.box) {
        out.push(DEC(answerText(task)));
      } else if (t.boxx) {
        out.push(task.answer + " x");
      } else if (t.boxFrac) {
        out.push(task.answer + T(" over ") + task.answer2);
      } else if (t.mixed) {
        out.push(task.answer + T(" and ") + task.answer2 + T(" over ") + t.mixed);
      } else if (t.fr) {
        out.push(t.fr[0] + " over " + t.fr[1]);
      } else if (t.boxOver) {
        out.push(task.answer + " over " + t.boxOver);
      } else if (t.x) {
        out.push(t.x === 1 ? "x" : t.x + " x");
      } else {
        out.push(String(t.n));
      }
    }
    return out.join(" ") + (task.layout === "solve" ? ", x " + T("equals") + " " + task.answer : "") + ".";
  }

  function promptFor(task) {
    if (task.prompt) {
      return T(task.prompt);
    }
    if (task.kind === "sign") {
      return T("Which sign fits?");
    }
    return task.left.pile !== undefined ? T("Which has more?") : T("Which is bigger?");
  }

  function setPrompt(level, text) {
    if (el.helpBox) {
      el.helpBox.hidden = true;
    }
    el.prompt.innerHTML = level && !(INLINE && play.mode === "learn") ? '<span class="lv-play-level">' + F("Level {0}", level) + (LADDER && play && play.task && play.task.from ? ' <span class="lv-play-topic">' + T(play.task.from.tn) + "</span>" : "") + "</span>" : "";
    el.prompt.appendChild(document.createTextNode(text));
  }

  function render() {
    var task = play.task;
    setPrompt(play.level, promptFor(task));
    showHelpButton();
    if (task.kind === "number") {
      el.board.innerHTML = numberHtml(task) + padHtml(task.neg);
      play.typed = "";
      play.bad = false;
      play.boxClass = byId("lv-answer").className;
      play.part = 0;
      if (task.answer2 !== undefined) {
        byId("lv-answer").className += " is-active";
      }
    } else if (task.kind === "longdiv") {
      el.board.innerHTML = ldHtml(task) + padHtml(false);
      play.step = 0;
      play.bad = false;
      play.qInt = ldInt(task);
      byId("lv-ldbox-0").className = "math-answer lv-ld-box is-active";
    } else if (task.kind === "column") {
      el.board.innerHTML = columnHtml(task) + padHtml(false);
      play.col = 0;
      play.bad = false;
      play.cur = task.da.slice();
      play.lent = [];
      markColumn(0);
    } else if (task.kind === "pick") {
      el.board.innerHTML = (task.show ? '<div class="lv-pick-show"><span class="lv-frac-big" role="img" aria-label="' + task.show[0] + T(" over ") + task.show[1] + '"><span aria-hidden="true">' + task.show[0] + '</span><span aria-hidden="true">' + task.show[1] + "</span></span></div>" : "") + (task.row ? '<div class="' + (task.rowCls || "lv-pat-row") + ' lv-pat-task" role="img" aria-label="' + task.rowAlt + '">' + task.row + "</div>" : "") + '<div class="math-pair' + (task.options ? " lv-pick-many" : "") + '">' + (task.options ? task.options.map(pickHtml).join("") : pickHtml(task.left, 0) + pickHtml(task.right, 1)) + "</div>";
    } else {
      el.board.innerHTML = '<div class="math-compare">' + sideHtml(task.left) + '<span class="math-slot" id="' + PRE + '-slot"></span>' + sideHtml(task.right) + "</div>" + signsHtml();
    }
    if (!INLINE || engaged) {
      el.prompt.focus(INLINE ? { preventScroll: true } : undefined);
    }
  }

  function say(text) {
    el.live.textContent = text;
  }

  function setFoot(state, text) {
    el.foot.className = "math-foot" + (state ? " is-" + state : "");
    el.go.hidden = true;
    el.back.hidden = true;
    if (!state) {
      el.footMsg.innerHTML = "";
      return;
    }
    el.footMsg.innerHTML = '<svg class="math-ico" aria-hidden="true" focusable="false"><use xlink:href="#' + (state === "right" ? "math-i-check" : "math-i-close") + '"></use></svg>';
    el.footMsg.appendChild(document.createTextNode(T(text)));
  }

  function answers() {
    return [].slice.call(el.board.querySelectorAll("[data-pick], [data-sign]"));
  }

  function rightButton() {
    var task = play.task;
    if (task.pick !== undefined) {
      return el.board.querySelector('[data-pick="' + task.pick + '"]');
    }
    var list = answers();
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      if (b.hasAttribute("data-sign") ? b.getAttribute("data-sign") === compare(task.left, task.right) : compare(b.getAttribute("data-pick") === "0" ? task.left : task.right, b.getAttribute("data-pick") === "0" ? task.right : task.left) === ">") {
        return b;
      }
    }
    return null;
  }

  function lockAnswers() {
    var list = [].slice.call(el.board.querySelectorAll("[data-pick], [data-sign], [data-key]"));
    for (var i = 0; i < list.length; i++) {
      list[i].disabled = true;
    }
  }

  function fillSlot() {
    var slot = byId("lv-slot");
    if (slot) {
      slot.innerHTML = SIGN_HTML[compare(play.task.left, play.task.right)];
      slot.className = "math-slot is-filled";
    }
  }

  function explain() {
    var task = play.task;
    if (task.say) {
      return task.say;
    }
    if (task.kind === "number") {
      return numberWords(task);
    }
    if (task.kind === "longdiv") {
      return task.a + T(" divided by ") + task.b + T(" equals ") + task.answer + ".";
    }
    if (task.kind === "column") {
      return task.a + (task.op === "-" ? T(" minus ") : task.op === "*" ? T(" times ") : T(" plus ")) + task.b + T(" equals ") + task.answer + ".";
    }
    if (task.pick !== undefined) {
      return F("The right picture has {0} equal parts with {1} colored.", task.show[1], task.show[0]);
    }
    return words(task.left) + T(" is ") + SIGN_LABELS[compare(task.left, task.right)] + " " + words(task.right) + ".";
  }

  function openPlayer() {
    if (el.player.hidden) {
      el.player.hidden = false;
      document.documentElement.className += " math-lock";
    }
  }

  function closePlayer() {
    run++;
    stopClock();
    el.player.hidden = true;
    document.documentElement.className = document.documentElement.className.replace(/\s*math-lock/g, "");
    var opener = play && play.opener;
    var passed = play && play.mode === "learn" && play.passed ? play.level : 0;
    var popped = play && play.newDone ? play.newDone : [];
    play = null;
    showBest();
    var done = doneLevels();
    for (var i = 0; i < done.length; i++) {
      if (done[i] !== passed) {
        markDone(done[i], popped.indexOf(done[i]) >= 0);
      }
    }
    var saved = loadLevel();
    if (passed) {
      jump(passed);
    } else if (saved) {
      jump(saved);
    }
    var onCard = opener && cards.indexOf(opener) >= 0;
    if (onCard) {
      cards[current].focus();
    } else if (opener) {
      opener.focus();
    }
    if (passed) {
      celebrate(passed, onCard);
    }
  }

  function celebrate(level, moveFocus) {
    var id = run;
    setTimeout(function () {
      markDone(level, true);
    }, 300);
    if (level >= LEVELS) {
      return;
    }
    setTimeout(function () {
      if (id !== run) {
        return;
      }
      go(level + 1);
      if (moveFocus) {
        cards[level + 1].focus({ preventScroll: true });
      }
    }, 1100);
  }

  function renderBar() {
    el.fill.style.width = Math.round(100 * play.index / COUNT) + "%";
    el.bar.setAttribute("aria-valuemax", COUNT);
    el.bar.setAttribute("aria-valuenow", play.index);
  }

  function startLearn(level, opener) {
    run++;
    stopClock();
    play = { mode: "learn", level: level, index: 0, firstTry: 0, missed: false, done: false, task: null, opener: opener || (play && play.opener) };
    saveLevel(level);
    openPlayer();
    el.bar.className = "math-bar";
    el.bar.setAttribute("role", "progressbar");
    el.fill.className = "math-bar-fill";
    el.seconds.textContent = "";
    nextLearnTask();
  }

  function newGem() {
    play.gem = play.gem === undefined ? rand(0, GEMS - 1) : other(play.gem, 0, GEMS - 1);
  }

  function nextLearnTask() {
    if (play.index >= COUNT) {
      finishLearn();
      return;
    }
    play.task = fresh(play.level);
    newGem();
    play.missed = false;
    play.done = false;
    setFoot(null);
    renderBar();
    render();
  }

  function finishLearn() {
    play.done = true;
    play.passed = play.firstTry / COUNT > PASS;
    if (play.passed) {
      saveDone(play.level);
      if (play.level < LEVELS) {
        saveLevel(play.level + 1);
      }
    }
    setFoot(null);
    setPrompt(0, F("Level {0} done", play.level));
    var all = play.firstTry === COUNT;
    var more = play.level < LEVELS;
    el.board.innerHTML =
      '<div class="math-reward">' +
      '<p class="lv-reward-text">' + (all ? F("All {0} right on the first try.", COUNT) : F("{0} of {1} right on the first try.", play.firstTry, COUNT)) + "</p>" +
      '<div class="math-reward-actions">' +
      (more ? '<button type="button" class="math-btn math-btn-go" data-act="next">' + T("Next level") + "</button>" : "") +
      '<button type="button" class="math-btn' + (more ? "" : " math-btn-go") + '" data-act="again">' + T("Play again") + "</button>" +
      (INLINE ? "" : '<button type="button" class="math-btn" data-act="close">' + T("Close") + "</button>") +
      "</div></div>";
    say(F("Level {0} done.", play.level) + " " + F("{0} of {1} right on the first try.", play.firstTry, COUNT));
    el.board.querySelector(".math-btn").focus();
  }

  function helpSlides() {
    var titles = (levelData(play.level, "data-help") || "").split("|");
    var slides = el.slides.children;
    var list = [];
    for (var i = 0; i < slides.length; i++) {
      if (titles.indexOf(slides[i].getAttribute("data-title")) >= 0) {
        list.push(slides[i]);
      }
    }
    return list;
  }

  function showHelpButton() {
    if (!el.helpBox) {
      return;
    }
    el.helpBox.hidden = play.mode !== "learn" || !helpSlides().length;
    el.helpTip.textContent = levelData(play.level, "data-help-tip") || T("Theory");
  }

  function tipShown() {
    if (!el.helpBox || el.helpBox.hidden || el.helpBox.className.indexOf("is-quiet") >= 0) {
      return false;
    }
    try {
      return el.helpBox.matches(":hover") || el.help.matches(":focus-visible");
    } catch (err) {
      return false;
    }
  }

  function loudTip() {
    el.helpBox.className = el.helpBox.className.replace(/\s*is-quiet/g, "");
  }

  function openHelp() {
    if (!play || play.mode !== "learn" || play.done || play.help) {
      return;
    }
    var saved = document.createDocumentFragment();
    while (el.board.firstChild) {
      saved.appendChild(el.board.firstChild);
    }
    var moved = saved.querySelectorAll(".is-wrong, .is-filled, .is-on");
    for (var i = 0; i < moved.length; i++) {
      moved[i].style.animation = "none";
    }
    var shaking = saved.querySelectorAll(".is-shake");
    for (var j = 0; j < shaking.length; j++) {
      shaking[j].className = shaking[j].className.replace(/\s*is-shake/g, "");
    }
    play.help = { slides: helpSlides(), index: 0, board: saved, foot: el.foot.className, msg: el.footMsg.innerHTML };
    showHelp();
  }

  function showHelp() {
    var help = play.help;
    var slide = help.slides[help.index];
    setPrompt(play.level, slide.getAttribute("data-heading") || slide.getAttribute("data-title"));
    el.board.innerHTML = slide.innerHTML;
    setFoot(null);
    el.back.hidden = help.index === 0;
    el.go.textContent = help.index < help.slides.length - 1 ? T("Next") : T("Back to the exercise");
    el.go.hidden = false;
    el.prompt.focus();
  }

  function closeHelp() {
    var help = play.help;
    play.help = null;
    el.board.innerHTML = "";
    el.board.appendChild(help.board);
    setPrompt(play.level, promptFor(play.task));
    el.go.textContent = "Next";
    el.go.hidden = true;
    el.back.hidden = true;
    el.foot.className = help.foot;
    el.footMsg.innerHTML = help.msg;
    showHelpButton();
    el.help.focus();
  }

  function stopClock() {
    live = false;
    clock++;
  }

  function startClock() {
    clock++;
    var id = clock;
    var started = new Date().getTime();
    live = true;
    function tick() {
      if (id !== clock || !live) {
        return;
      }
      var left = Math.max(0, limit - (new Date().getTime() - started));
      var part = left / limit;
      el.fill.style.width = (reduced ? Math.ceil(part * 5) * 20 : part * 100) + "%";
      el.fill.className = "math-bar-fill" + (part < 0.3 ? " is-low" : "");
      el.seconds.textContent = Math.ceil(left / 1000) + " s";
      if (left <= 0) {
        timeUp();
        return;
      }
      if (window.requestAnimationFrame) {
        window.requestAnimationFrame(tick);
      } else {
        setTimeout(tick, 50);
      }
    }
    tick();
    setTimeout(function () {
      if (id === clock && live) {
        timeUp();
      }
    }, limit + 100);
  }

  function startCheck() {
    run++;
    stopClock();
    play = { mode: "check", level: 1, inLevel: 0, done: true, task: null, found: 1, opener: el.check };
    openPlayer();
    el.bar.className = "math-bar lvl-timer";
    el.bar.removeAttribute("role");
    el.fill.className = "math-bar-fill";
    el.fill.style.width = "100%";
    el.seconds.textContent = "";
    setFoot(null);
    setPrompt(0, T("Check level"));
    el.board.innerHTML =
      '<div class="math-reward">' +
      '<p class="lv-reward-text">' + (LADDER ? T("Answer as fast as you can. The tasks come from all the topics and get harder and harder.") : T("Answer as fast as you can. The tasks get harder and harder.")) + "</p>" +
      '<div class="math-reward-actions"><button type="button" class="math-btn math-btn-go" data-act="start">' + T("Start") + "</button></div>" +
      "</div>";
    if (!INLINE || engaged) {
      el.board.querySelector(".math-btn-go").focus();
    }
  }

  function countdown(n, id) {
    if (id !== run) {
      return;
    }
    setPrompt(0, T("Get ready"));
    el.board.innerHTML = '<p class="lvl-q lvl-count">' + n + "</p>";
    setTimeout(function () {
      if (n > 1) {
        countdown(n - 1, id);
      } else if (id === run) {
        nextCheckTask();
      }
    }, 800);
  }

  function nextCheckTask() {
    play.task = fresh(play.level);
    if (LADDER) {
      el.player.className = el.player.className.replace(mixClass, "") + " lv-" + play.task.from.t;
      mixClass = " lv-" + play.task.from.t;
    }
    newGem();
    limit = 10000 * (play.task.kind === "column" ? play.task.cols : play.task.kind === "longdiv" ? play.task.steps.length : 1);
    play.done = false;
    setFoot(null);
    render();
    startClock();
  }

  function finishCheck(found, all) {
    stopClock();
    play.done = true;
    play.found = Math.min(found, LEVELS);
    saveLevel(play.found);
    play.newDone = LADDER ? [] : saveDoneUpTo(all ? LEVELS : play.found - 1);
    var from = LADDER && !all && play.task ? play.task.from : null;
    var stop = from ? F("You stopped at {0} in {1}.", from.n, from.tn) : "";
    var learn = LADDER ? (from ? '<button type="button" class="math-btn math-btn-go" data-act="learn">' + T("Practice it") + "</button>" : "") : '<button type="button" class="math-btn math-btn-go" data-act="learn">' + F("Start level {0}", play.found) + "</button>";
    var before = loadBest();
    var note;
    if (!before) {
      note = T("This is your score to beat.");
    } else if (play.found > before) {
      note = T("New personal best!");
    } else if (play.found === before) {
      note = T("Same as your best. Try again to beat it.");
    } else {
      note = F("Your best is level {0}. Try again to beat it.", before);
    }
    if (play.found > before) {
      saveBest(play.found);
    }
    el.seconds.textContent = "";
    setFoot(null);
    setPrompt(0, T("Your level"));
    el.board.innerHTML =
      '<div class="math-reward">' +
      '<p class="lv-result"><span class="lvl-result-num">' + play.found + "</span></p>" +
      '<p class="lv-best-note' + (before && play.found > before ? " is-new" : "") + '">' + note + "</p>" +
      (stop ? '<p class="lv-best-note lv-stop-note">' + stop + "</p>" : "") +
      '<div class="math-reward-actions">' +
      learn +
      '<button type="button" class="math-btn' + (learn ? "" : " math-btn-go") + '" data-act="check">' + T("Try again") + "</button>" +
      (INLINE ? "" : '<button type="button" class="math-btn" data-act="close">' + T("Close") + "</button>") +
      "</div></div>";
    showBest();
    say(F("Your level is {0}.", play.found) + " " + note + (stop ? " " + stop : ""));
    el.board.querySelector(".math-btn-go").focus();
  }

  function later(fn, ms) {
    var id = run;
    setTimeout(function () {
      if (id === run && play) {
        fn();
      }
    }, ms);
  }

  function timeUp() {
    if (!live || !play || play.done) {
      return;
    }
    stopClock();
    play.done = true;
    el.fill.style.width = "0%";
    el.seconds.textContent = "0 s";
    lockAnswers();
    reveal();
    setFoot("wrong", "Time is up!");
    say(T("Time is up.") + " " + explain());
    later(function () {
      finishCheck(play.level);
    }, 1600);
  }

  function reveal() {
    if (play.task.kind === "column") {
      revealColumn();
      return;
    }
    if (play.task.kind === "longdiv") {
      revealLd();
      return;
    }
    if (play.task.kind === "number") {
      var box = byId("lv-answer");
      box.textContent = DEC(answerText(play.task));
      box.className = play.boxClass + " lv-shown";
      if (play.task.answer2 !== undefined) {
        var box2 = byId("lv-answer2");
        box2.textContent = play.task.answer2;
        box2.className = play.boxClass + " lv-shown";
      }
      return;
    }
    var right = rightButton();
    if (right) {
      right.className += " lv-shown";
    }
  }

  function advanceCheck() {
    play.inLevel++;
    if (play.inLevel >= PER_LEVEL) {
      play.inLevel = 0;
      play.level++;
    }
    if (play.level > LEVELS) {
      finishCheck(LEVELS, true);
    } else {
      nextCheckTask();
    }
  }

  function solvedLearn() {
    if (!play.missed) {
      play.firstTry++;
    }
    play.index++;
    renderBar();
    var praise = pick(PRAISE);
    setFoot("right", praise);
    say(praise + " " + explain());
    later(nextLearnTask, 1000);
  }

  function curBox() {
    return byId(play.part ? "lv-answer2" : "lv-answer");
  }

  function curText() {
    return play.part ? String(play.task.answer2) : answerText(play.task);
  }

  function typedRight() {
    var t = play.typed;
    if (play.task.dec) {
      var scale = play.task.dec === 2 ? 100 : 10;
      return /^(\d+\.?\d*|\.\d+)$/.test(t) && Math.round(parseFloat(t) * scale) === Math.round(play.task.answer * scale);
    }
    return /^-?\d+$/.test(t) && +t === (play.part ? play.task.answer2 : play.task.answer);
  }

  function checkNumber() {
    if (!play.typed || play.typed === "0." || play.bad) {
      return;
    }
    var box = curBox();
    var good = typedRight();
    var two = play.task.answer2 !== undefined;
    if (good && two && !play.part) {
      box.className = play.boxClass + " is-filled";
      play.part = 1;
      play.typed = "";
      curBox().className = play.boxClass + " is-active";
      return;
    }
    if (play.mode === "check") {
      stopClock();
      play.done = true;
      lockAnswers();
      if (good) {
        box.className = play.boxClass + " is-filled";
        setFoot("right", "Correct!");
        later(advanceCheck, 600);
      } else {
        reveal();
        setFoot("wrong", F("Not quite. The answer is {0}.", two ? F("{0}, remainder {1}", play.task.answer, play.task.answer2) : DEC(answerText(play.task))));
        say(T("Not quite.") + " " + explain());
        later(function () {
          finishCheck(play.level);
        }, 1600);
      }
      return;
    }
    if (good) {
      play.done = true;
      box.className = play.boxClass + " is-filled";
      lockAnswers();
      solvedLearn();
    } else {
      play.missed = true;
      play.bad = true;
      box.className = play.boxClass + (two ? " is-active" : "") + " lv-bad is-shake";
      setFoot("wrong", "Try again!");
      say(T("Try again."));
    }
  }

  function type(key) {
    if (!play || play.done || !play.task) {
      return;
    }
    if (play.task.kind === "column") {
      columnKey(key);
      return;
    }
    if (play.task.kind === "longdiv") {
      ldKey(key);
      return;
    }
    if (play.task.kind !== "number") {
      return;
    }
    if (key === "check") {
      checkNumber();
      return;
    }
    var box = curBox();
    if (play.bad) {
      play.typed = "";
      play.bad = false;
      box.className = play.boxClass + (play.task.answer2 !== undefined ? " is-active" : "");
      setFoot(null);
    }
    if (key === "del") {
      play.typed = play.typed.slice(0, -1);
    } else if (key === "-") {
      if (play.task.neg) {
        play.typed = play.typed.charAt(0) === "-" ? play.typed.slice(1) : "-" + play.typed;
      }
    } else if (key === ".") {
      if (!play.task.neg && play.typed.indexOf(".") < 0 && play.typed.length < 3) {
        play.typed = (play.typed || "0") + ".";
      }
    } else if (play.typed.length < (play.task.dec === 2 ? 5 : 4)) {
      play.typed = (play.typed === "0" ? "" : play.typed) + key;
    }
    box.textContent = DEC(play.typed);
    if (play.typed && (typedRight() || play.typed.replace(".", "").length >= curText().replace(".", "").length)) {
      checkNumber();
    }
  }

  function answer(button) {
    if (!play || play.done || button.disabled) {
      return;
    }
    var good = button === rightButton();
    if (play.mode === "check") {
      stopClock();
      play.done = true;
      lockAnswers();
      if (good) {
        button.className += " is-right";
        fillSlot();
        setFoot("right", "Correct!");
        later(advanceCheck, 600);
      } else {
        button.className += " is-wrong";
        reveal();
        setFoot("wrong", "Not quite.");
        say(T("Not quite.") + " " + explain());
        later(function () {
          finishCheck(play.level);
        }, 1600);
      }
      return;
    }
    if (good) {
      play.done = true;
      button.className += " is-right";
      lockAnswers();
      fillSlot();
      solvedLearn();
    } else {
      play.missed = true;
      button.className += " is-wrong";
      button.disabled = true;
      setFoot("wrong", "Try again!");
      say(T("Try again."));
    }
  }

  function act(name) {
    if (name === "next") {
      if (INLINE) {
        window.location.href = el.player.getAttribute("data-next");
      } else {
        startLearn(play.level + 1);
      }
    } else if (name === "again") {
      startLearn(play.level);
    } else if (name === "learn") {
      if (INLINE) {
        window.location.href = LADDER ? play.task.from.p : el.player.getAttribute("data-pages").split(",")[play.found - 1];
      } else {
        startLearn(play.found);
      }
    } else if (name === "check") {
      startCheck();
    } else if (name === "start") {
      play.level = 1;
      play.inLevel = 0;
      run++;
      countdown(3, run);
    } else {
      closePlayer();
    }
  }

  if (!INLINE) {
    el.strip.addEventListener("scroll", function () {
      var i = nearest();
      if (i !== current) {
        show(i);
      }
    });

    el.strip.addEventListener("click", function (e) {
      var node = e.target;
      while (node && node !== el.strip && cards.indexOf(node) < 0) {
        node = node.parentNode;
      }
      var i = cards.indexOf(node);
      if (i < 0) {
        return;
      }
      if (i === current) {
        if (i > 0) {
          play = null;
          startLearn(i, node);
        }
      } else {
        e.preventDefault();
        go(i);
      }
    });

    el.strip.addEventListener("focus", function (e) {
      var i = cards.indexOf(e.target);
      if (i >= 0 && i !== current) {
        go(i);
      }
    }, true);

    el.prev.addEventListener("click", function () {
      if (current > 0) {
        go(current - 1);
      }
    });

    el.next.addEventListener("click", function () {
      if (current < LEVELS) {
        go(current + 1);
      }
    });
  }

  if (el.check) {
    el.check.addEventListener("click", function () {
      play = null;
      startCheck();
    });
  }

  if (el.close) {
    el.close.addEventListener("click", closePlayer);
  }

  if (el.reset) {
    el.reset.addEventListener("click", startOver);
  }

  if (el.help) {
    el.help.addEventListener("click", openHelp);
    el.help.addEventListener("blur", loudTip);
    el.helpBox.addEventListener("mouseleave", loudTip);
  }

  el.go.addEventListener("click", function () {
    if (play && play.help) {
      if (play.help.index < play.help.slides.length - 1) {
        play.help.index++;
        showHelp();
      } else {
        closeHelp();
      }
    }
  });

  el.back.addEventListener("click", function () {
    if (play && play.help) {
      play.help.index--;
      showHelp();
    }
  });

  el.board.addEventListener("click", function (e) {
    engaged = true;
    var node = e.target;
    while (node && node !== el.board && !(node.hasAttribute && (node.hasAttribute("data-pick") || node.hasAttribute("data-sign") || node.hasAttribute("data-act") || node.hasAttribute("data-key")))) {
      node = node.parentNode;
    }
    if (!node || node === el.board) {
      return;
    }
    if (node.hasAttribute("data-act")) {
      act(node.getAttribute("data-act"));
    } else if (node.hasAttribute("data-key")) {
      if (!node.disabled) {
        type(node.getAttribute("data-key"));
      }
    } else {
      answer(node);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (el.player.hidden) {
      return;
    }
    if (e.key === "Escape" || e.keyCode === 27) {
      if (tipShown()) {
        el.helpBox.className += " is-quiet";
        return;
      }
      if (!INLINE) {
        closePlayer();
      }
      return;
    }
    var focus = document.activeElement;
    if (INLINE && !(el.player.contains(focus) || ((!focus || focus === document.body) && boot.last === el.player))) {
      return;
    }
    engaged = true;
    if ((e.key === "Tab" || e.keyCode === 9) && !INLINE) {
      var list = [].slice.call(el.player.querySelectorAll("button, input")).filter(function (b) {
        return !b.disabled && b.offsetParent !== null;
      });
      if (!list.length) {
        e.preventDefault();
        return;
      }
      var first = list[0];
      var last = list[list.length - 1];
      if (e.shiftKey && (document.activeElement === first || list.indexOf(document.activeElement) < 0)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (document.activeElement === last || list.indexOf(document.activeElement) < 0)) {
        e.preventDefault();
        first.focus();
      }
      return;
    }
    if (!play || play.done || play.help) {
      return;
    }
    if (play.task && (play.task.kind === "number" || play.task.kind === "column" || play.task.kind === "longdiv")) {
      if (/^[0-9]$/.test(e.key)) {
        e.preventDefault();
        type(e.key);
      } else if (e.key === "." || e.key === ",") {
        e.preventDefault();
        type(".");
      } else if (e.key === "-" || e.key === "Subtract") {
        e.preventDefault();
        type("-");
      } else if (e.key === "Backspace") {
        e.preventDefault();
        type("del");
      } else if (e.key === "Enter" && !(document.activeElement && document.activeElement.tagName === "BUTTON")) {
        e.preventDefault();
        type("check");
      }
      return;
    }
    var list2 = answers();
    var n = +e.key;
    if (n >= 1 && n <= list2.length) {
      answer(list2[n - 1]);
    } else if (e.key === ">" || e.key === "=" || e.key === "<") {
      var sign = el.board.querySelector('[data-sign="' + e.key + '"]');
      if (sign) {
        answer(sign);
      }
    }
  });

  document.addEventListener("lv-ld-layout", function () {
    if (play && play.task && play.task.kind === "longdiv" && !play.done) {
      render();
    }
  });

  var done = doneLevels();
  for (var d = 0; d < done.length; d++) {
    markDone(done[d], false);
  }
  showBest();
  if (INLINE && el.player.getAttribute("data-mode") === "check") {
    startCheck();
  } else if (INLINE) {
    startLearn(+el.player.getAttribute("data-level"));
  } else {
    var start = el.strip.getAttribute("data-start");
    jump(start !== null ? +start : (loadLevel() || 1));
  }
})();
