/* AI Coding Mentor — Learning Paths page logic.
   Uses the shared ACM contract (js/app.js) when present; falls back to
   localStorage directly so the page still works before app.js loads. */
(function () {
  "use strict";

  var hasACM = typeof window.ACM !== "undefined" && window.ACM;
  var root = document.getElementById("paths-root");
  if (!root) return;

  function esc(s) {
    if (hasACM && ACM.esc) return ACM.esc(String(s == null ? "" : s));
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function toast(msg) {
    if (hasACM && ACM.toast) { ACM.toast(msg); return; }
    var t = document.getElementById("toast-root");
    if (t) { t.textContent = msg; setTimeout(function () { t.textContent = ""; }, 3000); }
  }
  function getProgress() {
    try {
      if (hasACM && ACM.progress) return ACM.progress.get() || {};
    } catch (e) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem("acm_progress") || "{}"); } catch (e) { return {}; }
  }
  function saveProgress(p) {
    try {
      if (hasACM && ACM.progress) { ACM.progress.save(p); return; }
    } catch (e) { /* fall through */ }
    try { localStorage.setItem("acm_progress", JSON.stringify(p)); } catch (e) { /* storage unavailable */ }
  }
  function doneLessons(pathId) {
    var p = getProgress();
    if (p.paths && p.paths[pathId] && Array.isArray(p.paths[pathId].lessons)) return p.paths[pathId].lessons;
    return [];
  }
  function isDone(pathId, lessonId) { return doneLessons(pathId).indexOf(lessonId) !== -1; }
  function markDone(pathId, lessonId) {
    if (hasACM && ACM.progress && ACM.progress.markLessonDone) {
      ACM.progress.markLessonDone(pathId, lessonId);
    } else {
      var p = getProgress();
      p.paths = p.paths || {};
      p.paths[pathId] = p.paths[pathId] || { lessons: [] };
      if (p.paths[pathId].lessons.indexOf(lessonId) === -1) p.paths[pathId].lessons.push(lessonId);
      saveProgress(p);
    }
  }
  function findPath(id) {
    for (var i = 0; i < ACM_DATA_PATHS.length; i++) if (ACM_DATA_PATHS[i].id === id) return ACM_DATA_PATHS[i];
    return null;
  }
  function findLesson(path, id) {
    for (var i = 0; i < path.lessons.length; i++) if (path.lessons[i].id === id) return { lesson: path.lessons[i], index: i };
    return null;
  }

  var state = { view: "list", pathId: null, lessonId: null, picked: -1, answered: false };

  function progressBar(done, total) {
    var pct = total ? Math.round((done / total) * 100) : 0;
    return '<div class="progress-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Progress ' + pct + ' percent">' +
      '<div style="width:' + pct + '%"></div></div><p>' + done + " of " + total + " lessons done (" + pct + "%)</p>";
  }

  function renderList() {
    state.view = "list";
    /* No intro paragraph here: paths.html already prints it above
       #paths-root — rendering it again duplicated it word for word. */
    var html = '<div class="grid">';
    ACM_DATA_PATHS.forEach(function (path) {
      var done = doneLessons(path.id).length;
      var total = path.lessons.length;
      var pct = total ? Math.round((done / total) * 100) : 0;
      var levelLine = "";
      if (hasACM && ACM.progress) {
        /* v2.4.2: the Web path's lang is 'Web Development', which the
           trainer has no questions for — its practice level never moved.
           The Web path is JavaScript at heart, so use that for levels. */
        var levelLang = path.lang === 'Web Development' ? 'JavaScript' : path.lang;
        var unlocked = ACM.progress.unlockedLevel(levelLang);
        var passedCount = (ACM.levels || []).filter(function (lv) { return ACM.progress.passedLevel(levelLang, lv); }).length;
        levelLine = "<p>Practice level: <strong>" + esc(ACM.levelLabels[unlocked] || unlocked) + "</strong> unlocked (" + passedCount + " of 5 levels passed)</p>";
      }
      html += '<article class="card"><h2>' + esc(path.title) + '</h2>' +
        '<p><span class="badge">' + esc(path.lang) + '</span></p>' +
        '<p>' + esc(path.desc) + '</p>' +
        '<p>' + total + ' lessons</p>' + progressBar(done, total) + levelLine +
        '<p style="display:flex;gap:8px;flex-wrap:wrap;"><a class="btn btn-ghost" href="trainer.html">Trainer</a>' +
        '<a class="btn btn-ghost" href="mock.html">Mock tests</a>' +
        '<a class="btn btn-ghost" href="exam.html">Exam</a>' +
        '<a class="btn btn-ghost" href="certificate.html">Certificate</a></p>' +
        '<button type="button" class="btn btn-primary" data-open-path="' + esc(path.id) + '">' +
        (done > 0 ? (pct === 100 ? "Review path" : "Continue path") : "Start path") + '</button></article>';
    });
    html += "</div>";
    root.innerHTML = html;
  }

  function renderPath(path) {
    state.view = "path";
    var done = doneLessons(path.id);
    var complete = done.length >= path.lessons.length;
    var html = '<button type="button" class="btn btn-ghost" data-back="list">&larr; All paths</button>' +
      '<h2>' + esc(path.title) + '</h2><p>' + esc(path.desc) + '</p>' + progressBar(done.length, path.lessons.length);
    if (complete) {
      html += '<div class="card"><h3>Path complete — well done!</h3>' +
        '<p>You finished every lesson in ' + esc(path.title) + '. Next: practise at each level, then take the proctored exam to earn your certificate.</p>' +
        '<p style="display:flex;gap:8px;flex-wrap:wrap;"><a class="btn btn-primary" href="exam.html">Take the exam</a> ' +
        '<a class="btn btn-ghost" href="trainer.html">Practise</a> ' +
        '<a class="btn btn-ghost" href="certificate.html">My certificates</a></p></div>';
    }
    html += '<ol>';
    path.lessons.forEach(function (lesson, i) {
      var d = isDone(path.id, lesson.id);
      /* <ol> already numbers the items — no "(i + 1)." prefix here,
         or every lesson shows two numbers ("1. 1. Variables"). */
      html += '<li><button type="button" class="btn btn-ghost" data-open-lesson="' + esc(lesson.id) + '">' +
        (d ? "Done — " : "") + esc(lesson.title) + "</button></li>";
    });
    html += "</ol>";
    root.innerHTML = html;
  }

  function renderLesson(path, found) {
    state.view = "lesson";
    state.picked = -1; state.answered = false;
    var lesson = found.lesson, i = found.index;
    var d = isDone(path.id, lesson.id);
    var next = path.lessons[i + 1] || null;
    var html = '<button type="button" class="btn btn-ghost" data-back="path">&larr; Back to ' + esc(path.title) + '</button>' +
      '<p><span class="badge">' + esc(path.title) + '</span> Lesson ' + (i + 1) + " of " + path.lessons.length + "</p>" +
      "<h2>" + esc(lesson.title) + "</h2>";
    lesson.concept.forEach(function (para) { html += "<p>" + esc(para) + "</p>"; });
    html += '<h3>Example</h3><pre class="code-block"><code>' + esc(lesson.code) + '</code></pre>' +
      '<button type="button" class="btn btn-ghost" id="copy-code">Copy example</button>';
    html += '<h3>Check your understanding</h3><p>' + esc(lesson.check.q) + "</p>" +
      '<div role="group" aria-label="Answer options">';
    lesson.check.options.forEach(function (opt, idx) {
      html += '<button type="button" class="btn btn-ghost check-option" data-option="' + idx + '">' + esc(opt) + "</button> ";
    });
    html += '</div><div id="check-feedback" aria-live="polite"></div>';
    html += '<p><button type="button" class="btn btn-primary" id="mark-done"' + (d ? " disabled" : "") + ">" +
      (d ? "Lesson done" : "Mark as done") + "</button></p>";
    /* v2.4.1 ads: free users see an ad after every 3rd lesson
       (lessons 3 and 6). js/ads.js fills or removes the slot;
       Pro users never see it. */
    if ((i + 1) % 3 === 0) {
      html += '<div class="ad-slot" data-ad-slot="lesson"></div>';
    }
    if (next) {
      html += '<p><button type="button" class="btn btn-ghost" data-open-lesson="' + esc(next.id) + '">Next lesson: ' + esc(next.title) + " &rarr;</button></p>";
    } else {
      html += '<p><button type="button" class="btn btn-ghost" data-back="path">Finish path</button></p>';
    }
    root.innerHTML = html;

    document.getElementById("copy-code").addEventListener("click", function () {
      var text = lesson.code;
      function doneCopy() { toast("Example copied."); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(doneCopy, function () { fallbackCopy(text); doneCopy(); });
      } else { fallbackCopy(text); doneCopy(); }
    });
    document.getElementById("mark-done").addEventListener("click", function () {
      markDone(path.id, lesson.id);
      toast("Lesson marked as done.");
      renderLesson(path, found);
      if (hasACM && ACM.nav && ACM.nav.render) { /* header streak may update on next render */ }
    });
  }
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text; document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); } catch (e) { /* copy unavailable */ }
    document.body.removeChild(ta);
  }

  root.addEventListener("click", function (e) {
    var t = e.target.closest("[data-open-path],[data-open-lesson],[data-back],.check-option");
    if (!t) return;
    if (t.hasAttribute("data-open-path")) {
      var path = findPath(t.getAttribute("data-open-path"));
      if (path) { state.pathId = path.id; renderPath(path); window.scrollTo(0, 0); }
      return;
    }
    if (t.hasAttribute("data-open-lesson")) {
      var p2 = findPath(state.pathId);
      if (p2) {
        var found = findLesson(p2, t.getAttribute("data-open-lesson"));
        if (found) { state.lessonId = found.lesson.id; renderLesson(p2, found); window.scrollTo(0, 0); }
      }
      return;
    }
    if (t.hasAttribute("data-back")) {
      if (t.getAttribute("data-back") === "list") renderList();
      else { var p3 = findPath(state.pathId); if (p3) renderPath(p3); }
      window.scrollTo(0, 0);
      return;
    }
    if (t.classList.contains("check-option")) {
      var p4 = findPath(state.pathId);
      var f = p4 && findLesson(p4, state.lessonId);
      if (!p4 || !f) return;
      var idx = parseInt(t.getAttribute("data-option"), 10);
      var fb = document.getElementById("check-feedback");
      var correct = idx === f.lesson.check.answer;
      /* Highlight the option just picked: green if correct, red if wrong.
         The inline message below is the ONLY feedback — no toast as well,
         so the learner never sees the same result twice. */
      var opts = document.querySelectorAll(".check-option");
      for (var oi = 0; oi < opts.length; oi++) opts[oi].classList.remove("correct", "wrong");
      t.classList.add(correct ? "correct" : "wrong");
      fb.innerHTML = "<p><strong>" + (correct ? "Correct." : "Not quite — try again.") + "</strong> " + esc(f.lesson.check.explain) + "</p>";
    }
  });

  if (hasACM && ACM.nav && ACM.nav.render) ACM.nav.render();
  renderList();
})();
