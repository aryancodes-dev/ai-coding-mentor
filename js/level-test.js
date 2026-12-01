/* AI Coding Mentor — Level Test page logic.
   15 questions, one at a time, no timer. Score bands:
   0-6 Beginner, 7-11 Intermediate, 12-15 Advanced.
   Uses the shared ACM contract (js/app.js) when present, with a
   localStorage fallback so the page still works before app.js loads. */
(function () {
  "use strict";

  var hasACM = typeof window.ACM !== "undefined" && window.ACM;
  var root = document.getElementById("level-root");
  if (!root || typeof ACM_DATA_LEVEL === "undefined") return;
  var TOTAL = ACM_DATA_LEVEL.length;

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
    try { if (hasACM && ACM.progress) return ACM.progress.get() || {}; } catch (e) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem("acm_progress") || "{}"); } catch (e) { return {}; }
  }
  function saveProgress(p) {
    try { if (hasACM && ACM.progress) { ACM.progress.save(p); return; } } catch (e) { /* fall through */ }
    try { localStorage.setItem("acm_progress", JSON.stringify(p)); } catch (e) { /* storage unavailable */ }
  }

  var answers = []; /* answers[i] = chosen option index, or -1 */
  var current = 0;
  var saved = false;

  function levelFor(score) {
    if (score <= 6) return { name: "Beginner", startLevel: "easy", path: "python", pathName: "Python Basics", alt: "C Programming", altId: "c",
      advice: "Start from the very beginning. Python Basics (or C Programming if you prefer your BCA syllabus order) builds the core ideas step by step — variables, decisions, loops and functions." };
    if (score <= 11) return { name: "Intermediate", startLevel: "intermediate", path: "javascript", pathName: "JavaScript Basics", alt: "Data Structures and Algorithms", altId: "dsa",
      advice: "You know the basics. JavaScript Basics turns that knowledge into interactive web pages, or jump to Data Structures and Algorithms to sharpen problem solving." };
    return { name: "Advanced", startLevel: "hard", path: "dsa", pathName: "Data Structures and Algorithms", alt: "Web Development", altId: "web",
      advice: "You are ready for harder material. Data Structures and Algorithms prepares you for interviews, and Web Development turns your skills into portfolio projects." };
  }

  /* Split a level-test question into its prompt and its code block.
     Data format is "Prompt?\n\n<code…>" (questions without code, such as
     the logic ones, have no blank line and no code block). */
  function splitQuestion(text) {
    var raw = String(text == null ? "" : text);
    var idx = raw.indexOf("\n\n");
    if (idx === -1) return { prompt: raw, code: "" };
    return { prompt: raw.slice(0, idx), code: raw.slice(idx + 2) };
  }
  /* Every question renders the same way: prompt as a heading, code (when
     the question has any) in a monospace <pre><code> block — never code
     inline in a heading and never as a bold plain paragraph. */
  function questionHtml(q, headingTag) {
    var parts = splitQuestion(q.q);
    var html = "<" + headingTag + ">" + esc(parts.prompt).replace(/\n/g, "<br>") + "</" + headingTag + ">";
    if (parts.code) html += '<pre class="code-block"><code>' + esc(parts.code) + "</code></pre>";
    return html;
  }

  function renderIntro() {
    var p = getProgress();
    var prev = p.level ? "<p>Your saved level is <strong>" + esc(p.level) + "</strong>. You can retake the test any time to update it.</p>" : "";
    root.innerHTML = '<div class="card"><h2>How the test works</h2>' +
      "<p>This placement test finds your starting level so the mentor can recommend the right learning path. It has <strong>" + TOTAL + " questions</strong> covering Python, C, Java, JavaScript and logic / data structures.</p>" +
      "<p>There is <strong>no time pressure</strong> — take as long as you need on each question. You answer one question at a time and can review every question with its explanation at the end.</p>" +
      "<p>Your answers are only used to place you. Nothing is sent anywhere; your level is saved on this device only when you choose to save it.</p>" + prev +
      '<button type="button" class="btn btn-primary" id="start-test">Start the test</button></div>';
    document.getElementById("start-test").addEventListener("click", function () {
      answers = []; for (var i = 0; i < TOTAL; i++) answers.push(-1);
      current = 0; saved = false;
      renderQuestion();
    });
  }

  function renderQuestion() {
    var q = ACM_DATA_LEVEL[current];
    /* Progress = questions answered, not questions viewed. answers[current]
       is already set before this re-render on an option tap, so the bar
       moves immediately on every tap instead of lagging one question
       behind (the old current / TOTAL showed 0% on the first question
       even after answering it). */
    var answeredCount = answers.filter(function (a) { return a !== -1; }).length;
    var pct = Math.round((answeredCount / TOTAL) * 100);
    var html = '<p>Question ' + (current + 1) + " of " + TOTAL + "</p>" +
      '<div class="progress-bar" role="progressbar" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100" aria-label="Test progress ' + pct + ' percent"><div style="width:' + pct + '%"></div></div>' +
      '<p><span class="badge">' + esc(q.topic) + "</span></p>" +
      questionHtml(q, "h2") +
      '<div role="group" aria-label="Answer options">';
    q.options.forEach(function (opt, idx) {
      var sel = answers[current] === idx ? " btn-primary" : " btn-ghost";
      html += '<p><button type="button" class="btn' + sel + ' level-option" data-option="' + idx + '">' + esc(opt) + "</button></p>";
    });
    html += "</div>" +
      '<p><button type="button" class="btn btn-ghost" id="prev-q"' + (current === 0 ? " disabled" : "") + ">Previous</button> " +
      '<button type="button" class="btn btn-primary" id="next-q" ' + (answers[current] === -1 ? "disabled" : "") + ">" +
      (current === TOTAL - 1 ? "See my result" : "Next") + "</button></p>" +
      "<p>Answered " + answers.filter(function (a) { return a !== -1; }).length + " of " + TOTAL + ".</p>";
    root.innerHTML = html;

    root.querySelectorAll(".level-option").forEach(function (btn) {
      btn.addEventListener("click", function () {
        answers[current] = parseInt(btn.getAttribute("data-option"), 10);
        renderQuestion();
      });
    });
    document.getElementById("prev-q").addEventListener("click", function () {
      if (current > 0) { current--; renderQuestion(); }
    });
    document.getElementById("next-q").addEventListener("click", function () {
      if (answers[current] === -1) { toast("Pick an answer first."); return; }
      if (current === TOTAL - 1) renderResult();
      else { current++; renderQuestion(); }
    });
    /* No scroll here: answering or moving between questions must not
       jump the page (scrolling happens only in renderResult / retake). */
  }

  function renderResult() {
    var score = 0;
    ACM_DATA_LEVEL.forEach(function (q, i) { if (answers[i] === q.answer) score++; });
    var level = levelFor(score);
    var html = '<div class="card"><h2>Your result</h2>' +
      '<p class="stat">Score: ' + score + " / " + TOTAL + "</p>" +
      "<p>Your level is <strong>" + level.name + "</strong>.</p>" +
      "<p>" + esc(level.advice) + "</p>" +
      "<p>Your practice starting level is <strong>" +
      (hasACM && ACM.levelLabels ? ACM.levelLabels[level.startLevel] : level.startLevel) +
      "</strong> — the Trainer, mock tests and exams start there, and harder levels unlock as you pass each one.</p>" +
      '<p>Recommended starting path: <a class="btn btn-primary" href="paths.html">Start ' + esc(level.pathName) + '</a> ' +
      '<a class="btn btn-ghost" href="paths.html">Browse all paths</a></p>' +
      '<p><button type="button" class="btn btn-primary" id="save-level"' + (saved ? " disabled" : "") + ">" +
      (saved ? "Level saved" : "Save my level") + "</button> " +
      '<button type="button" class="btn btn-ghost" id="retake">Retake the test</button></p></div>' +
      "<h2>Review your answers</h2>";
    ACM_DATA_LEVEL.forEach(function (q, i) {
      var correct = answers[i] === q.answer;
      html += '<article class="card"><p><span class="badge">' + esc(q.topic) + "</span> " +
        (correct ? "<strong>Correct</strong>" : "<strong>Not correct</strong>") + "</p>" +
        questionHtml(q, "h3") +
        "<p>Your answer: " + esc(answers[i] === -1 ? "No answer" : q.options[answers[i]]) + "<br>Correct answer: " + esc(q.options[q.answer]) + "</p>" +
        "<p>" + esc(q.explain) + "</p></article>";
    });
    root.innerHTML = html;
    document.getElementById("save-level").addEventListener("click", function () {
      var p = getProgress();
      p.level = level.name;
      saveProgress(p);
      if (hasACM && ACM.progress && ACM.progress.setStartLevel) {
        // v2: the level-test result sets the practice starting level.
        ACM.progress.setStartLevel(level.startLevel);
      } else {
        p.startLevel = level.startLevel;
        saveProgress(p);
      }
      saved = true;
      toast("Your level (" + level.name + ") has been saved.");
      document.getElementById("save-level").disabled = true;
      document.getElementById("save-level").textContent = "Level saved";
    });
    document.getElementById("retake").addEventListener("click", function () {
      answers = []; current = 0; saved = false;
      renderIntro();
      window.scrollTo(0, 0);
    });
    window.scrollTo(0, 0);
  }

  if (hasACM && ACM.nav && ACM.nav.render) ACM.nav.render();
  renderIntro();
})();
