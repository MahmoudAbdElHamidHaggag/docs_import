(function () {
  "use strict";

  var START_XP = 100;
  var XP_PER_EXERCISE = 10;
  var METER_MS = 1000;
  var XP_DELAY_MS = 200;

  var LESSON = window.questLesson;
  var STEPS = LESSON.steps;
  var PYTHON = LESSON.language === "python";
  var CSS = LESSON.language === "css";
  var JAVA = LESSON.language === "java";

  function diagramHtml(parts) {
    var html = '<figure class="quest-diagram">';
    for (var i = 0; i < parts.length; i++) {
      if (i) {
        html += '<span class="quest-plus" aria-hidden="true">+</span>';
      }
      html += diagramPart(esc(parts[i][0]), parts[i][1]);
    }
    return html + "</figure>";
  }

  function diagramPart(code, label) {
    return (
      '<span class="quest-diagram-part">' +
      '<code class="quest-key notranslate">' + code + "</code>" +
      '<span class="quest-brace" aria-hidden="true"></span>' +
      '<span class="quest-diagram-label">' + label + "</span>" +
      "</span>"
    );
  }

  function byId(id) {
    return document.getElementById(id);
  }

  var el = {
    mapView: byId("quest-mapview"),
    tabbar: document.querySelector(".quest-tabbar"),
    tile: byId("quest-maptile"),
    tileLabel: byId("quest-maptile-label"),
    tileCount: byId("quest-maptile-count"),
    tileDone: byId("quest-maptile-done"),
    tip: byId("quest-tip"),
    lynx: byId("quest-lynx"),
    scrim: byId("quest-scrim"),
    signin: byId("quest-signin"),
    signinText: byId("quest-signin-text"),
    signinClose: byId("quest-signin-close"),
    player: byId("quest-player"),
    back: byId("quest-back"),
    close: byId("quest-close"),
    progress: byId("quest-progress"),
    tutor: byId("quest-tutor"),
    speech: byId("quest-speech"),
    body: byId("quest-body"),
    footer: byId("quest-footer"),
    feedback: byId("quest-feedback"),
    status: byId("quest-status"),
    why: byId("quest-why"),
    whySheet: byId("quest-why-sheet"),
    whyScrim: byId("quest-why-scrim"),
    whyTitle: byId("quest-why-title"),
    whyText: byId("quest-why-text"),
    whyClose: byId("quest-why-close"),
    action: byId("quest-action")
  };
  if (!el.tile || !el.player) {
    return;
  }
  el.stage = el.player.querySelector(".quest-stage");

  var exit = document.querySelector(".quest-exit");
  var from = document.referrer;
  if (exit && from.indexOf(location.origin + "/") === 0 && from.indexOf("/adventure/") === -1) {
    exit.href = from;
  }

  var state = {
    index: 0,
    solved: [],
    firstTry: [],
    answer: -1,
    mode: "open",
    xp: START_XP,
    layer: null,
    opener: null,
    action: null,
    finished: false,
    rewardXp: null
  };

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function tokenClass(token) {
    if (!PYTHON && !JAVA) {
      return "quest-tag";
    }
    if (JAVA && /^(String|int|double|boolean|char)$/.test(token)) {
      return "quest-tag";
    }
    return /^["']/.test(token) ? "quest-str" : /^\d/.test(token) ? "quest-num" : "quest-fn";
  }

  function highlightCss(line) {
    var m = /^(\s*)([^{]*?)(\s*\{.*)$/.exec(line);
    var html = "";
    if (m && m[2]) {
      html = esc(m[1]) + '<span class="quest-sel">' + esc(m[2]) + "</span>";
      line = m[3];
    }
    return html + esc(line).replace(/([\w-]+)(\s*:\s*)([^;}]+)/g, '<span class="quest-prop">$1</span>$2<span class="quest-val">$3</span>');
  }

  function highlight(code) {
    if (CSS && code.indexOf("\n") > -1) {
      var rows = code.split("\n");
      for (var r = 0; r < rows.length; r++) {
        rows[r] = highlight(rows[r]);
      }
      return rows.join("\n");
    }
    if (CSS && code.indexOf("<") < 0) {
      return highlightCss(code);
    }
    var parts = code.split(
      JAVA
        ? /("[^"]*"|'[^']*'|\b(?:String|int|double|boolean|char)\b|\b\d+\b|\b[a-zA-Z_]\w*(?=\())/
        : PYTHON
          ? /("[^"]*"|'[^']*'|\b\d+\b|\b[a-zA-Z_]\w*(?=\())/
          : /(<\/?[a-zA-Z][^>]*>)/
    );
    var html = "";
    for (var i = 0; i < parts.length; i++) {
      html += i % 2 ? '<span class="' + tokenClass(parts[i]) + '">' + esc(parts[i]) + "</span>" : esc(parts[i]);
    }
    return html;
  }

  function formatWhy(text) {
    return esc(text).replace(/`([^`]+)`/g, '<code class="notranslate">$1</code>');
  }

  function formatXp(n) {
    return n < 1000 ? String(n) : Math.round(n / 100) / 10 + "k";
  }

  function instantScroll(scroll) {
    var root = document.documentElement;
    var behavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    scroll();
    root.style.scrollBehavior = behavior;
  }

  var lockedY = 0;

  function lockScroll() {
    var root = document.documentElement;
    if (root.classList.contains("quest-lock")) {
      return;
    }
    lockedY = window.pageYOffset;
    document.body.style.top = -lockedY + "px";
    root.classList.add("quest-lock");
  }

  function unlockScroll() {
    var root = document.documentElement;
    if (!root.classList.contains("quest-lock")) {
      return;
    }
    root.classList.remove("quest-lock");
    document.body.style.top = "";
    instantScroll(function () {
      window.scrollTo(0, lockedY);
    });
  }

  function openLayer(layer) {
    layer.hidden = false;
    state.layer = layer;
    lockScroll();
  }

  function closeLayers() {
    el.scrim.hidden = true;
    el.signin.hidden = true;
    el.player.hidden = true;
    state.layer = null;
    unlockScroll();
    (state.opener || el.tile).focus();
    state.opener = null;
  }

  function openSignin(message, opener, source) {
    if (lynx.busy) {
      stopLynx();
    }
    var links = el.signin.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].className = links[i].className.replace(/\b(ga-appdemo-modal-[a-z]+)\S*/, "$1-" + source);
    }
    var link = links[0];
    state.opener = opener;
    el.signinText.textContent = message;
    el.scrim.hidden = false;
    openLayer(el.signin);
    link.focus();
  }

  function closeLesson(message, source) {
    closeLayers();
    el.tip.hidden = state.finished;
    openSignin(message || "Sign in to save your progress and keep playing.", el.tile, source);
  }

  function leaveLesson() {
    if (state.rewardXp !== null) {
      collect(state.rewardXp);
    } else {
      closeLesson("", "lesson-closed");
    }
  }

  function startLesson() {
    state.index = 0;
    state.solved = [];
    state.firstTry = [];
    el.scrim.hidden = true;
    el.tutor.hidden = false;
    openLayer(el.player);
    renderStep();
  }

  function trapFocus(e, box) {
    var nodes = box.querySelectorAll("button, a[href], iframe, [tabindex]");
    var list = [];
    for (var i = 0; i < nodes.length; i++) {
      if (!nodes[i].disabled && nodes[i].getAttribute("tabindex") !== "-1" && nodes[i].getClientRects().length) {
        list.push(nodes[i]);
      }
    }
    if (!list.length) {
      return;
    }
    var active = document.activeElement;
    var outside = !box.contains(active);
    if (e.shiftKey && (active === list[0] || outside)) {
      e.preventDefault();
      list[list.length - 1].focus();
    } else if (!e.shiftKey && (active === list[list.length - 1] || outside)) {
      e.preventDefault();
      list[0].focus();
    }
  }

  function setAction(label, style, disabled, fn) {
    var cls = "quest-btn";
    if (style === "continue") {
      cls += " quest-btn-continue quest-notch";
    } else if (style === "retry") {
      cls += " quest-btn-retry quest-notch";
    } else if (style === "collect") {
      cls += " quest-notch";
    }
    el.action.className = cls;
    el.action.textContent = label;
    el.action.disabled = disabled;
    state.action = fn;
  }

  function renderProgress() {
    var complete = state.rewardXp !== null;
    var html = "";
    for (var i = 0; i < STEPS.length; i++) {
      var cls = complete || i < state.index ? " is-done" : i === state.index ? " is-current" : "";
      html += '<span class="quest-dot' + cls + '"></span>';
    }
    el.progress.innerHTML = html;
    el.progress.setAttribute("aria-valuemax", STEPS.length);
    el.progress.setAttribute("aria-valuenow", complete ? STEPS.length : state.index + 1);
    el.progress.setAttribute("aria-valuetext", complete ? "Lesson complete" : "Step " + (state.index + 1) + " of " + STEPS.length);
  }

  function renderStep() {
    var step = STEPS[state.index];
    state.rewardXp = null;
    renderProgress();
    el.back.disabled = state.index === 0;

    var html = '<div class="quest-speech-in">' + step.speech;
    if (step.speechCode) {
      html += '<pre class="quest-speech-code notranslate"><code>' + highlight(step.speechCode) + "</code></pre>";
    }
    el.speech.innerHTML = html + "</div>";
    var codes = el.speech.getElementsByTagName("code");
    for (var i = 0; i < codes.length; i++) {
      codes[i].className += " notranslate";
    }

    hideFeedback();
    if (step.type === "learn") {
      renderLearn(step);
      setAction("Next", "dark", false, next);
    } else if (state.solved[state.index]) {
      state.answer = solution(step);
      showResult(true);
    } else {
      state.answer = emptyAnswer(step);
      state.mode = "open";
      setAction("Check", "dark", true, check);
      renderExercise();
    }
    el.stage.scrollTop = 0;
    el.speech.focus();
    if (!el.feedback.hidden) {
      keepAnswerInView();
    }
  }

  function renderLearn(step) {
    if (step.diagram) {
      el.body.innerHTML = diagramHtml(step.diagram);
    } else if (step.code) {
      var lines = step.code.split("\n");
      var html = "";
      for (var i = 0; i < lines.length; i++) {
        html += '<span class="quest-line"><span class="quest-ln">' + (i + 1) + "</span><code>" + highlight(lines[i]) + "</code></span>";
      }
      var bar = step.toggle
        ? '<div class="quest-editor-bar"><span class="quest-gto-bar" aria-hidden="true"><i></i><i></i><i></i></span>' +
          '<span class="quest-toggle" role="group" aria-label="Show">' +
          '<button type="button" class="quest-toggle-btn" data-view="code" aria-pressed="true">Code</button>' +
          '<button type="button" class="quest-toggle-btn" data-view="result" aria-pressed="false">Result</button>' +
          "</span></div>"
        : "";
      el.body.innerHTML =
        '<div class="quest-tryit' + (step.toggle ? " quest-editor" : "") + (step.codeOnly ? " quest-tryit-code" : "") + '">' + bar +
        '<pre class="quest-code notranslate">' + html + "</pre>" +
        (step.codeOnly
          ? ""
          : '<iframe class="quest-result" title="' + (PYTHON || JAVA ? "Output" : "Result in the browser") + '"' + (step.toggle ? " hidden" : "") + "></iframe>") +
        "</div>";
      if (step.codeOnly) {
        return;
      }
      var frame = el.body.getElementsByTagName("iframe")[0];
      var doc = PYTHON
        ? '<!DOCTYPE html><html><head></head><body style="background-color: #000000; color: #ffffff; font-family: consolas,\'courier new\',monospace;"><pre>' + esc(step.output) + "</pre></body></html>"
        : "<!DOCTYPE html><html><head></head><body>" + (step.result || step.code) + "</body></html>";
      if ("srcdoc" in frame) {
        frame.setAttribute("srcdoc", doc);
      } else {
        frame.contentWindow.document.open();
        frame.contentWindow.document.write(doc);
        frame.contentWindow.document.close();
      }
      if (step.toggle === "result") {
        showView("result");
      }
    } else {
      el.body.innerHTML = "";
    }
  }

  function showView(view) {
    var buttons = el.body.querySelectorAll("[data-view]");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].setAttribute("aria-pressed", buttons[i].getAttribute("data-view") === view ? "true" : "false");
    }
    el.body.querySelector(".quest-code").hidden = view !== "code";
    el.body.querySelector(".quest-result").hidden = view !== "result";
  }

  function emptyAnswer(step) {
    if (step.type !== "fill") {
      return -1;
    }
    var a = [];
    for (var s = 0; s < step.answer.length; s++) {
      a.push(-1);
    }
    return a;
  }

  function solution(step) {
    if (step.type !== "fill") {
      return step.correct;
    }
    var a = [];
    for (var s = 0; s < step.answer.length; s++) {
      for (var t = 0; t < step.tiles.length; t++) {
        if (step.tiles[t] === step.answer[s] && a.indexOf(t) < 0) {
          a.push(t);
          break;
        }
      }
    }
    return a;
  }

  function isAnswered() {
    return typeof state.answer === "number" ? state.answer > -1 : state.answer.indexOf(-1) < 0;
  }

  function isCorrect(step, a) {
    if (step.type !== "fill") {
      return a === step.correct;
    }
    for (var s = 0; s < step.answer.length; s++) {
      if (a[s] < 0 || step.tiles[a[s]] !== step.answer[s]) {
        return false;
      }
    }
    return true;
  }

  function pickClass(i) {
    if (i !== state.answer) {
      return "";
    }
    return state.mode === "open" ? " is-selected" : state.mode === "correct" ? " is-correct" : " is-wrong";
  }

  function pickAttrs(i) {
    return ' data-key="pick-' + i + '" aria-pressed="' + (i === state.answer) + '"' + (state.mode === "open" ? "" : " disabled");
  }

  function choiceHtml(step) {
    var html = '<div class="quest-options" role="group" aria-label="Answers">';
    for (var i = 0; i < step.options.length; i++) {
      html += '<button type="button" class="quest-option' + pickClass(i) + '"' + pickAttrs(i) + ">" + esc(step.options[i]) + "</button>";
    }
    return html + "</div>";
  }

  function renderTag(match, closing, tag, attrs) {
    return closing ? "</span>" : '<span class="quest-render-' + tag + '"' + attrs + ">";
  }

  function outputHtml(step) {
    var html = '<div class="quest-gto" role="group" aria-label="Answers">';
    for (var i = 0; i < step.options.length; i++) {
      html +=
        '<button type="button" class="quest-gto-opt' + pickClass(i) + '"' + pickAttrs(i) + ">" +
        '<span class="quest-gto-bar" aria-hidden="true"><i></i><i></i><i></i></span>' +
        (PYTHON
          ? '<span class="quest-render quest-render-console">' + esc(step.options[i]) + "</span>"
          : '<span class="quest-render">' + step.options[i].replace(/<(\/?)(p|h1)((?:\s[^>]*)?)>/g, renderTag) + "</span>") +
        "</button>";
    }
    return html + "</div>";
  }

  function errorHtml(step) {
    var html = '<pre class="quest-code quest-code-block notranslate">';
    for (var i = 0; i < step.lines.length; i++) {
      html +=
        '<button type="button" class="quest-line' + pickClass(i) + '"' + pickAttrs(i) + ">" +
        '<span class="quest-ln">' + (i + 1) + "</span><code>" + highlight(step.lines[i]) + "</code></button>";
    }
    return html + "</pre>";
  }

  function slotHtml(step, s, isNext) {
    var t = state.answer[s];
    var cls = "quest-slot" + (t > -1 ? " is-filled" : "");
    if (state.mode === "open") {
      cls += isNext && step.code ? " is-next" : "";
    } else {
      cls += step.tiles[t] === step.answer[s] ? " is-correct" : " is-wrong";
    }
    return (
      '<button type="button" class="' + cls + '" data-key="slot-' + s + '"' +
      ' aria-label="' + esc("Blank " + (s + 1) + ": " + (t > -1 ? step.tiles[t] : "empty")) + '"' +
      (state.mode === "open" ? "" : " disabled") + ">" +
      (t > -1 ? esc(step.tiles[t]) : "") +
      "</button>"
    );
  }

  function fillHtml(step) {
    var pieces = step.text.split("[blank]");
    var next = state.answer.indexOf(-1);
    var html = step.code ? '<pre class="quest-code quest-builder notranslate">' : '<p class="quest-sentence">';
    for (var i = 0; i < pieces.length; i++) {
      if (pieces[i]) {
        html += step.code ? '<span class="quest-builder-text">' + esc(pieces[i]) + "</span>" : esc(pieces[i]);
      }
      if (i < pieces.length - 1) {
        html += slotHtml(step, i, i === next);
      }
    }
    html += step.code ? "</pre>" : "</p>";

    html += '<div class="quest-tiles notranslate' + (step.code ? " quest-tiles-code" : "") + '" role="group" aria-label="Answer tiles">';
    for (var t = 0; t < step.tiles.length; t++) {
      if (state.answer.indexOf(t) > -1) {
        html += '<span class="quest-chip is-ghost" aria-hidden="true"><span>' + esc(step.tiles[t]) + "</span></span>";
      } else {
        html +=
          '<button type="button" class="quest-chip" data-key="tile-' + t + '"' +
          (state.mode === "open" ? ' draggable="true"' : " disabled") + ">" + esc(step.tiles[t]) + "</button>";
      }
    }
    return html + "</div>";
  }

  function renderExercise(focusKey) {
    var step = STEPS[state.index];
    if (step.type === "choice") {
      el.body.innerHTML = choiceHtml(step);
    } else if (step.type === "output") {
      el.body.innerHTML = outputHtml(step);
    } else if (step.type === "error") {
      el.body.innerHTML = errorHtml(step);
    } else {
      el.body.innerHTML = fillHtml(step);
    }
    if (state.mode === "open") {
      el.action.disabled = !isAnswered();
    }
    if (focusKey === "action") {
      el.action.focus();
    } else if (focusKey) {
      var target = el.body.querySelector('[data-key="' + focusKey + '"]');
      if (target) {
        target.focus();
      }
    }
  }

  function nextFreeTile(after) {
    var tiles = STEPS[state.index].tiles;
    for (var k = 1; k <= tiles.length; k++) {
      var t = (after + k) % tiles.length;
      if (state.answer.indexOf(t) < 0) {
        return "tile-" + t;
      }
    }
    return "action";
  }

  function placeTile(t, slot) {
    var a = state.answer;
    if (slot < 0) {
      slot = a.indexOf(-1);
    }
    if (slot < 0) {
      return;
    }
    a[slot] = t;
    renderExercise(nextFreeTile(t));
  }

  function clearSlot(slot) {
    var t = state.answer[slot];
    if (t > -1) {
      state.answer[slot] = -1;
      renderExercise("tile-" + t);
    }
  }

  function keyOf(node) {
    while (node && node !== el.body) {
      if (node.getAttribute && node.getAttribute("data-key")) {
        return node.getAttribute("data-key");
      }
      node = node.parentNode;
    }
    return null;
  }

  function check() {
    var ok = isCorrect(STEPS[state.index], state.answer);
    if (state.firstTry[state.index] === undefined) {
      state.firstTry[state.index] = ok;
    }
    if (ok) {
      state.solved[state.index] = true;
    }
    showResult(ok);
    el.action.focus();
  }

  function showResult(ok) {
    state.mode = ok ? "correct" : "wrong";
    renderExercise();
    showFeedback(ok);
    if (ok) {
      setAction("Next", "continue", false, next);
    } else {
      setAction("Try again", "retry", false, retry);
    }
  }

  function retry() {
    state.answer = emptyAnswer(STEPS[state.index]);
    state.mode = "open";
    hideFeedback();
    setAction("Check", "dark", true, check);
    renderExercise();
    var first = el.body.querySelector("[data-key]");
    if (first) {
      first.focus();
    }
  }

  function showFeedback(ok) {
    var step = STEPS[state.index];
    el.footer.className = "quest-footer " + (ok ? "is-correct" : "is-wrong");
    el.feedback.hidden = false;
    el.status.innerHTML = ok
      ? '<img src="/adventure/img/demo/icon-correct.png" width="16" height="16" alt="">Correct'
      : '<svg class="quest-ico" width="18" height="18" aria-hidden="true" focusable="false"><use xlink:href="#quest-i-wrong"></use></svg>Wrong Answer';
    el.whyTitle.textContent = ok ? "Correct answer" : "Wrong answer";
    el.whyText.innerHTML = formatWhy(ok ? step.whyCorrect : step.whyWrong);
    keepAnswerInView();
  }

  function openWhy() {
    el.whyScrim.hidden = false;
    el.whySheet.hidden = false;
    el.whyClose.focus();
  }

  function closeWhy() {
    el.whyScrim.hidden = true;
    el.whySheet.hidden = true;
    if (!el.feedback.hidden) {
      el.why.focus();
    }
  }

  function keepAnswerInView() {
    el.stage.scrollTop = el.stage.scrollHeight;
  }

  function hideFeedback() {
    el.footer.className = "quest-footer";
    el.feedback.hidden = true;
    el.whyScrim.hidden = true;
    el.whySheet.hidden = true;
  }

  function next() {
    if (state.index < STEPS.length - 1) {
      state.index++;
      renderStep();
    } else {
      showReward();
    }
  }

  function back() {
    if (state.rewardXp !== null) {
      renderStep();
    } else if (state.index > 0) {
      state.index--;
      renderStep();
    }
  }

  function showReward() {
    var total = 0;
    var score = 0;
    for (var i = 0; i < STEPS.length; i++) {
      if (STEPS[i].type !== "learn") {
        total++;
        if (state.firstTry[i]) {
          score++;
        }
      }
    }
    var xp = score * XP_PER_EXERCISE;
    var percent = Math.round((score / total) * 100);

    state.rewardXp = xp;
    renderProgress();
    el.back.disabled = false;
    el.tutor.hidden = true;
    hideFeedback();
    el.body.innerHTML =
      '<div class="quest-reward" tabindex="-1">' +
      '<img src="/adventure/img/demo/xp-bolt.png" width="166" height="132" alt="">' +
      '<p class="quest-reward-xp is-waiting">+' + xp + "XP</p>" +
      '<p class="quest-reward-title">Good job!</p>' +
      '<div class="quest-meter"><p class="quest-meter-label">0%</p>' +
      '<span class="quest-meter-bar" aria-hidden="true"><span class="quest-meter-fill"></span></span></div>' +
      '<p class="quest-reward-note">Keep it up!</p>' +
      "</div>";
    setAction("Continue", "collect", true, function () {
      collect(xp);
    });
    el.stage.scrollTop = 0;
    var reward = el.body.firstChild;
    reward.focus();
    fillMeter(reward, percent, function () {
      setTimeout(function () {
        if (el.body.contains(reward)) {
          reward.querySelector(".quest-reward-xp").className = "quest-reward-xp is-new";
          el.action.disabled = false;
        }
      }, XP_DELAY_MS);
    });
  }

  function fillMeter(reward, percent, done) {
    var label = reward.querySelector(".quest-meter-label");
    var fill = reward.querySelector(".quest-meter-fill");
    if (reducedMotion() || !window.requestAnimationFrame) {
      fill.style.width = percent + "%";
      label.textContent = percent + "%";
      done();
      return;
    }
    var start = null;
    function frame(t) {
      if (!el.body.contains(reward)) {
        return;
      }
      if (start === null) {
        start = t;
      }
      var f = Math.min(1, (t - start) / METER_MS);
      var now = percent * (1 - (1 - f) * (1 - f));
      fill.style.width = now + "%";
      label.textContent = Math.round(now) + "%";
      if (f < 1) {
        requestAnimationFrame(frame);
      } else {
        done();
      }
    }
    requestAnimationFrame(frame);
  }

  function collect(xp) {
    state.xp += xp;
    var counters = document.querySelectorAll(".quest-xp");
    for (var i = 0; i < counters.length; i++) {
      counters[i].textContent = formatXp(state.xp);
    }
    el.tileDone.hidden = false;
    el.tileCount.hidden = true;
    el.tileLabel.textContent = "Lesson: " + LESSON.title + ", finished";
    state.finished = true;
    closeLesson("Like it? Sign in to keep playing.", "lesson-finished");
  }

  var MAP_W = 384;
  var MAP_H = 600;
  var WALK = [[150, 44], [52, 44], [52, 178]];
  var HOME = WALK[WALK.length - 1];
  var IN_TILE = [118, 185];
  var WALK_PX_PER_MS = 0.2;
  var PAUSE_MS = 600;
  var ENTER_MS = 300;
  var MAP_VIEW_MIN = 240;

  var lynx = { busy: false, timer: 0, frame: 0, at: HOME };

  function reducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function placeLynx(x, y, scale) {
    lynx.at = [x, y];
    el.lynx.style.left = ((Math.round(x / 2) * 2) / MAP_W) * 100 + "%";
    el.lynx.style.top = ((Math.round(y / 2) * 2) / MAP_H) * 100 + "%";
    el.lynx.style.transform = scale === 1 ? "" : "scale(" + scale + ")";
  }

  function fitMap() {
    var top = el.mapView.getBoundingClientRect().top - document.body.getBoundingClientRect().top;
    var room = window.innerHeight - top - el.tabbar.offsetHeight;
    el.mapView.style.maxHeight = Math.max(MAP_VIEW_MIN, room) + "px";
  }

  function showStart() {
    var bottom = el.tip.offsetTop + el.tip.offsetHeight + 16;
    el.mapView.scrollTop = Math.max(0, bottom - el.mapView.clientHeight);
  }

  function walk(points, done) {
    var legs = [];
    var total = 0;
    for (var i = 1; i < points.length; i++) {
      legs.push(Math.abs(points[i][0] - points[i - 1][0]) + Math.abs(points[i][1] - points[i - 1][1]));
      total += legs[i - 1];
    }
    var start = null;
    function frame(t) {
      if (start === null) {
        start = t;
      }
      var d = Math.min(total, (t - start) * WALK_PX_PER_MS);
      var leg = 0;
      while (leg < legs.length - 1 && d > legs[leg]) {
        d -= legs[leg];
        leg++;
      }
      var f = Math.min(1, d / legs[leg]);
      var a = points[leg];
      var b = points[leg + 1];
      placeLynx(a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, 1);
      if ((t - start) * WALK_PX_PER_MS < total) {
        lynx.frame = requestAnimationFrame(frame);
      } else {
        done();
      }
    }
    lynx.frame = requestAnimationFrame(frame);
  }

  function enterTile(done) {
    var from = lynx.at;
    var start = null;
    function frame(t) {
      if (start === null) {
        start = t;
      }
      var f = Math.min(1, (t - start) / ENTER_MS);
      placeLynx(from[0] + (IN_TILE[0] - from[0]) * f, from[1] + (IN_TILE[1] - from[1]) * f, 1 - f);
      if (f < 1) {
        lynx.frame = requestAnimationFrame(frame);
      } else {
        done();
      }
    }
    lynx.frame = requestAnimationFrame(frame);
  }

  function stopLynx() {
    clearTimeout(lynx.timer);
    cancelAnimationFrame(lynx.frame);
    lynx.busy = false;
    el.lynx.className = "quest-lynx";
    placeLynx(HOME[0], HOME[1], 1);
  }

  function startWalk() {
    if (reducedMotion() || !window.requestAnimationFrame) {
      return;
    }
    var begun = false;
    lynx.busy = "walk";
    placeLynx(WALK[0][0], WALK[0][1], 1);
    function begin() {
      if (begun || lynx.busy !== "walk") {
        return;
      }
      begun = true;
      lynx.timer = setTimeout(function () {
        el.lynx.className = "quest-lynx is-walking";
        walk(WALK, stopLynx);
      }, PAUSE_MS);
    }
    if (/\bquest-pixel-in\b/.test(document.documentElement.className)) {
      document.addEventListener("quest-pixel-done", begin);
      setTimeout(begin, 3500);
    } else {
      begin();
    }
  }

  function playLesson() {
    if (lynx.busy) {
      stopLynx();
    }
    el.tip.hidden = true;
    startLesson();
  }

  function hopIn() {
    if (lynx.busy === "hop") {
      return;
    }
    if (reducedMotion() || !window.requestAnimationFrame) {
      playLesson();
      return;
    }
    clearTimeout(lynx.timer);
    cancelAnimationFrame(lynx.frame);
    el.lynx.className = "quest-lynx";
    lynx.busy = "hop";
    enterTile(playLesson);
  }

  el.tile.addEventListener("click", hopIn);
  el.tip.addEventListener("click", hopIn);
  el.scrim.addEventListener("click", closeLayers);
  el.signinClose.addEventListener("click", closeLayers);
  el.signin.addEventListener("click", function (e) {
    if (e.target === el.signin) {
      closeLayers();
    }
  });
  document.addEventListener("click", function (e) {
    var node = e.target;
    while (node && node.getAttribute) {
      var name = node.getAttribute("data-quest-signin");
      if (name) {
        var source = name.replace(/^(your|the) /i, "").toLowerCase().replace(/\s+/g, "-");
        openSignin("Sign in to open " + name + " and keep your progress.", node, source);
        return;
      }
      node = node.parentNode;
    }
  });
  el.close.addEventListener("click", leaveLesson);
  el.back.addEventListener("click", back);
  el.action.addEventListener("click", function () {
    if (state.action) {
      state.action();
    }
  });
  el.why.addEventListener("click", openWhy);
  el.whyClose.addEventListener("click", closeWhy);
  el.whyScrim.addEventListener("click", closeWhy);

  el.body.addEventListener("click", function (e) {
    var view = e.target.getAttribute && e.target.getAttribute("data-view");
    if (view) {
      showView(view);
      return;
    }
    var key = keyOf(e.target);
    if (!key || state.mode !== "open") {
      return;
    }
    var n = +key.split("-")[1];
    if (key.indexOf("pick-") === 0) {
      state.answer = n;
      renderExercise(key);
    } else if (key.indexOf("tile-") === 0) {
      placeTile(n, -1);
    } else if (key.indexOf("slot-") === 0) {
      clearSlot(n);
    }
  });

  el.body.addEventListener("dragstart", function (e) {
    var key = keyOf(e.target);
    if (key && key.indexOf("tile-") === 0) {
      e.dataTransfer.setData("text", key);
    }
  });
  el.body.addEventListener("dragover", function (e) {
    var key = keyOf(e.target);
    if (key && key.indexOf("slot-") === 0) {
      e.preventDefault();
    }
  });
  el.body.addEventListener("drop", function (e) {
    var key = keyOf(e.target);
    var data = e.dataTransfer.getData("text");
    if (!key || key.indexOf("slot-") !== 0 || data.indexOf("tile-") !== 0 || state.mode !== "open") {
      return;
    }
    e.preventDefault();
    placeTile(+data.split("-")[1], +key.split("-")[1]);
  });

  document.addEventListener("keydown", function (e) {
    if (!state.layer) {
      return;
    }
    var sheet = state.layer === el.player && !el.whySheet.hidden;
    if (e.key === "Escape" || e.keyCode === 27) {
      if (sheet) {
        closeWhy();
      } else if (state.layer === el.player) {
        leaveLesson();
      } else {
        closeLayers();
      }
    } else if (e.key === "Tab" || e.keyCode === 9) {
      trapFocus(e, sheet ? el.whySheet : state.layer);
    }
  });

  fitMap();
  window.addEventListener("resize", fitMap);
  window.addEventListener("load", fitMap);
  showStart();
  startWalk();

  window.addEventListener("pageshow", function (e) {
    if (e.persisted) {
      if (lynx.busy) {
        stopLynx();
      }
      el.scrim.hidden = true;
      el.signin.hidden = true;
      el.player.hidden = true;
      state.layer = null;
      el.tip.hidden = state.finished;
      unlockScroll();
      showStart();
      startWalk();
    }
  });
})();
