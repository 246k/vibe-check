(function () {
  "use strict";

  var app = document.getElementById("app");
  var QUIZZES = window.QUIZZES;
  var CONFIG = window.VIBE_CONFIG || {};

  var state = {
    name: "",
    quizKey: null,
    steps: [],
    index: 0,
    answers: {},
    submitting: false
  };

  // ---------- small helpers ----------
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function store(key, val) {
    try { if (val === undefined) return localStorage.getItem(key); localStorage.setItem(key, val); } catch (e) { return null; }
  }
  function doneList() {
    try { return JSON.parse(store("vc_done") || "[]"); } catch (e) { return []; }
  }
  function markDone(key) {
    var d = doneList();
    if (d.indexOf(key) === -1) d.push(key);
    store("vc_done", JSON.stringify(d));
  }
  function optLabel(o) { return typeof o === "string" ? o : o.label; }
  function isOther(o) { return typeof o === "object" && o.other; }

  function buildSteps(quiz) {
    var steps = [];
    quiz.sections.forEach(function (sec) {
      if (sec.intro) steps.push({ type: "intro", text: sec.intro });
      sec.questions.forEach(function (q) {
        steps.push({ type: "q", q: q, scored: sec.scored, tag: sec.tag });
      });
    });
    return steps;
  }

  function questionNumber(i) {
    var n = 0, total = 0;
    state.steps.forEach(function (s, idx) {
      if (s.type === "q") { total++; if (idx <= i) n++; }
    });
    return { n: n, total: total };
  }

  // ---------- screens ----------
  function renderWelcome() {
    var done = doneList();
    var cards = Object.keys(QUIZZES).map(function (key) {
      var qz = QUIZZES[key];
      return (
        '<button class="quiz-card" type="button" data-quiz="' + key + '" aria-pressed="' + (state.quizKey === key) + '">' +
          '<span class="emoji" aria-hidden="true">' + qz.emoji + "</span>" +
          '<div class="t">' + esc(qz.title) + "</div>" +
          '<div class="b">' + esc(qz.blurb) + "</div>" +
          (done.indexOf(key) !== -1 ? '<div class="done">You already took this one</div>' : "") +
        "</button>"
      );
    }).join("");

    app.innerHTML =
      '<section class="screen">' +
        "<h1>Vibe <span class=\"accent\">check</span> <span class=\"spark\">✨</span></h1>" +
        '<p class="lede">A few questions so I can get to know you. No sign-in, and only your own score shows at the end.</p>' +
        '<label class="field-label" for="name">Your name</label>' +
        '<input id="name" type="text" autocomplete="given-name" maxlength="60" placeholder="First name is fine" value="' + esc(state.name) + '">' +
        '<div class="quiz-cards" role="group" aria-label="Choose a quiz">' + cards + "</div>" +
        '<div class="spacer"></div>' +
        '<button class="btn coral" id="start" type="button">Start</button>' +
      "</section>";

    var nameEl = document.getElementById("name");
    var startEl = document.getElementById("start");
    function sync() {
      state.name = nameEl.value;
      startEl.disabled = !(state.name.trim() && state.quizKey);
    }
    nameEl.addEventListener("input", sync);
    app.querySelectorAll(".quiz-card").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.quizKey = btn.getAttribute("data-quiz");
        app.querySelectorAll(".quiz-card").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === btn));
        });
        sync();
      });
    });
    startEl.addEventListener("click", function () {
      store("vc_name", state.name.trim());
      state.steps = buildSteps(QUIZZES[state.quizKey]);
      state.index = 0;
      state.answers = {};
      renderStep();
    });
    sync();
  }

  function topbar(i) {
    var pos = questionNumber(i);
    var pct = Math.round((pos.n / pos.total) * 100);
    return (
      '<div class="topbar">' +
        '<button class="back" type="button" id="back" aria-label="Back">←</button>' +
        '<div class="progress" aria-hidden="true"><div style="width:' + pct + '%"></div></div>' +
        '<span class="count">' + pos.n + "/" + pos.total + "</span>" +
      "</div>"
    );
  }

  function renderStep() {
    window.scrollTo(0, 0);
    var step = state.steps[state.index];
    if (!step) return renderSubmitting();

    if (step.type === "intro") {
      app.innerHTML =
        '<section class="screen">' + topbar(state.index) +
          '<div class="screen interlude">' +
            '<div class="big" aria-hidden="true">💌</div>' +
            "<h2>" + esc(step.text) + "</h2>" +
          "</div>" +
          '<button class="btn" id="next" type="button">Keep going</button>' +
        "</section>";
      document.getElementById("next").addEventListener("click", next);
      bindBack();
      return;
    }

    var q = step.q;
    var saved = state.answers[q.id];
    var opts = q.options.map(function (o, i) {
      var sel = saved && saved.i === i;
      return '<button class="option' + (sel ? " selected" : "") + '" type="button" data-i="' + i + '">' + esc(optLabel(o)) + "</button>";
    }).join("");

    var savedIsOther = saved && isOther(q.options[saved.i]);

    app.innerHTML =
      '<section class="screen">' + topbar(state.index) +
        (step.tag ? '<span class="tag">' + esc(step.tag) + "</span>" : "") +
        "<h2>" + esc(q.q) + "</h2>" +
        '<div class="options" role="group">' + opts + "</div>" +
        '<div class="other-box" id="otherBox"' + (savedIsOther ? "" : " hidden") + ">" +
          '<input type="text" id="otherText" maxlength="200" placeholder="Type your answer" value="' + esc(savedIsOther ? saved.text || "" : "") + '">' +
        "</div>" +
        '<div class="spacer"></div>' +
        '<button class="btn" id="next" type="button"' + (savedIsOther || saved ? "" : " hidden") + ">Next</button>" +
      "</section>";

    var otherBox = document.getElementById("otherBox");
    var otherText = document.getElementById("otherText");
    var nextBtn = document.getElementById("next");

    function syncNext() {
      var a = state.answers[q.id];
      if (!a) { nextBtn.hidden = true; return; }
      nextBtn.hidden = false;
      nextBtn.disabled = isOther(q.options[a.i]) && !(a.text || "").trim();
    }

    app.querySelectorAll(".option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var i = Number(btn.getAttribute("data-i"));
        app.querySelectorAll(".option").forEach(function (b) { b.classList.toggle("selected", b === btn); });
        if (isOther(q.options[i])) {
          state.answers[q.id] = { i: i, text: otherText.value };
          otherBox.hidden = false;
          otherText.focus();
          syncNext();
        } else {
          state.answers[q.id] = { i: i };
          otherBox.hidden = true;
          syncNext();
          setTimeout(next, 220);
        }
      });
    });
    otherText.addEventListener("input", function () {
      var a = state.answers[q.id];
      if (a) a.text = otherText.value;
      syncNext();
    });
    nextBtn.addEventListener("click", next);
    bindBack();
    syncNext();
  }

  function bindBack() {
    var b = document.getElementById("back");
    b.addEventListener("click", function () {
      if (state.index === 0) return renderWelcome();
      state.index--;
      renderStep();
    });
  }

  var advancing = false;
  function next() {
    if (advancing) return;
    advancing = true;
    setTimeout(function () { advancing = false; }, 250);
    state.index++;
    renderStep();
  }

  function renderSubmitting(errMsg) {
    window.scrollTo(0, 0);
    app.innerHTML =
      '<section class="screen interlude">' +
        (errMsg
          ? '<h2>Hmm, that didn\'t send.</h2><p class="error">' + esc(errMsg) + '</p><div style="height:20px"></div>' +
            '<button class="btn coral" id="retry" type="button">Try again</button>'
          : '<div class="spinner" aria-hidden="true">💗</div><h2>Adding it up…</h2>') +
      "</section>";
    if (errMsg) {
      document.getElementById("retry").addEventListener("click", function () { renderSubmitting(); });
      return;
    }
    submit();
  }

  function submit() {
    if (state.submitting) return;
    if (!CONFIG.scriptUrl) {
      return renderSubmitting("This quiz isn't connected yet. Let her know!");
    }
    state.submitting = true;

    // Send the question and answer text along with the picks, so the results sheet is readable.
    var answers = {};
    state.steps.forEach(function (s) {
      if (s.type !== "q") return;
      var a = state.answers[s.q.id];
      if (!a) return;
      var o = s.q.options[a.i];
      answers[s.q.id] = {
        i: a.i,
        q: s.q.q,
        label: optLabel(o),
        text: isOther(o) ? (a.text || "").trim() : undefined
      };
    });
    var payload = {
      quiz: state.quizKey,
      name: state.name.trim(),
      answers: answers
    };

    var controller = "AbortController" in window ? new AbortController() : null;
    var timer = setTimeout(function () { if (controller) controller.abort(); }, 25000);

    // text/plain keeps this a "simple" request, which Google Apps Script accepts without a CORS preflight.
    fetch(CONFIG.scriptUrl, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        clearTimeout(timer);
        state.submitting = false;
        if (!res || !res.ok) throw new Error((res && res.error) || "Something went wrong.");
        markDone(state.quizKey);
        renderResult(res);
      })
      .catch(function (err) {
        clearTimeout(timer);
        state.submitting = false;
        renderSubmitting(err && err.name === "AbortError" ? "It took too long. Check your connection." : "Check your connection and try again.");
      });
  }

  function renderResult(res) {
    window.scrollTo(0, 0);
    var score = Math.max(0, Math.min(100, Math.round(res.score)));
    var r = 90, c = 2 * Math.PI * r;
    var others = Object.keys(QUIZZES).filter(function (k) { return doneList().indexOf(k) === -1; });
    var label = state.quizKey === "compat" ? "compatible" : "correct";

    app.innerHTML =
      '<section class="screen result">' +
        '<div class="score-ring">' +
          '<svg viewBox="0 0 200 200" aria-hidden="true"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff6fa5"/><stop offset="1" stop-color="#b79cff"/></linearGradient></defs>' +
            '<circle cx="100" cy="100" r="' + r + '" fill="none" stroke="#ffffff" stroke-width="16"/>' +
            '<circle id="arc" cx="100" cy="100" r="' + r + '" fill="none" stroke="url(#g)" stroke-width="16" stroke-linecap="round" stroke-dasharray="' + c + '" stroke-dashoffset="' + c + '" style="transition: stroke-dashoffset 1.2s ease"/>' +
          "</svg>" +
          '<div class="num"><span id="num">0</span><small>%</small></div>' +
        "</div>" +
        '<p class="line">' + esc(res.line || "") + "</p>" +
        '<p class="lede" style="margin-top:0">' + esc(state.name.trim()) + ", you're " + score + "% " + label + ". Thanks for playing.</p>" +
        '<div class="spacer"></div>' +
        (others.length
          ? '<button class="btn" id="other" type="button">Take the other quiz</button>'
          : "") +
      "</section>";

    burst(score);
    requestAnimationFrame(function () {
      setTimeout(function () {
        document.getElementById("arc").style.strokeDashoffset = c * (1 - score / 100);
      }, 60);
    });
    var numEl = document.getElementById("num");
    var start = null;
    function tick(t) {
      if (!start) start = t;
      var p = Math.min(1, (t - start) / 1200);
      numEl.textContent = Math.round(score * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    var otherBtn = document.getElementById("other");
    if (otherBtn) {
      otherBtn.addEventListener("click", function () {
        state.quizKey = others[0];
        state.steps = buildSteps(QUIZZES[state.quizKey]);
        state.index = 0;
        state.answers = {};
        renderStep();
      });
    }
  }

  function reduced() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function floaties() {
    var el = document.getElementById("floaties");
    if (!el || reduced()) return;
    var icons = ["💗", "✨", "🫧", "💕", "⭐", "🌸"];
    for (var i = 0; i < 12; i++) {
      var s = document.createElement("span");
      s.textContent = icons[i % icons.length];
      s.style.left = Math.round(Math.random() * 95) + "%";
      s.style.fontSize = (14 + Math.random() * 16) + "px";
      s.style.animationDuration = (14 + Math.random() * 14) + "s";
      s.style.animationDelay = (-Math.random() * 25) + "s";
      el.appendChild(s);
    }
  }

  function burst(score) {
    if (reduced()) return;
    var wrap = document.createElement("div");
    wrap.className = "burst";
    var icons = score >= 60 ? ["💗", "💕", "✨", "💖", "🌸"] : ["✨", "🫧", "⭐"];
    for (var i = 0; i < 36; i++) {
      var s = document.createElement("span");
      s.textContent = icons[i % icons.length];
      s.style.left = Math.round(Math.random() * 100) + "%";
      s.style.fontSize = (16 + Math.random() * 18) + "px";
      s.style.animationDuration = (2.2 + Math.random() * 2) + "s";
      s.style.animationDelay = (Math.random() * 0.8) + "s";
      s.style.setProperty("--r", Math.round(Math.random() * 360 - 180) + "deg");
      wrap.appendChild(s);
    }
    document.body.appendChild(wrap);
    setTimeout(function () { wrap.remove(); }, 5000);
  }

  floaties();
  state.name = store("vc_name") || "";
  renderWelcome();
})();
