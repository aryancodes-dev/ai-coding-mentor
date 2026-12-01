/* AI Coding Mentor — Predict the Output Trainer (v2.0.0).
   15 questions per language per level (Easy, Intermediate, Hard, Pro,
   Extraordinary) for Python, C, C++, Java, JavaScript, DSA and SQL.
   Every answer was verified by actually running the code.
   Levels unlock in order: pass a level (60% or more in a round of
   that level) to unlock the next one. A user's level-test result sets
   their starting level. Uses the shared ACM contract (js/app.js) and
   data/trainer-data.js (global ACM_DATA_TRAINER). */
(function () {
  "use strict";

  var data = (typeof ACM_DATA_TRAINER !== "undefined") ? ACM_DATA_TRAINER : [];
  var questionArea = document.getElementById("question-area");
  var feedbackArea = document.getElementById("feedback-area");
  var nextBtn = document.getElementById("next-btn");
  var scoreText = document.getElementById("score-text");
  var progressBar = document.getElementById("progress-bar");
  var progressFill = document.getElementById("progress-fill");
  var shuffleToggle = document.getElementById("shuffle-toggle");
  var restartBtn = document.getElementById("restart-btn");
  var levelTabsEl = document.getElementById("level-tabs");
  var levelNoteEl = document.getElementById("level-note");

  var LEVELS = (ACM.levels && ACM.levels.slice()) || ["easy", "intermediate", "hard", "pro", "extraordinary"];
  var LABELS = ACM.levelLabels || {};

  var progress = (ACM.progress && ACM.progress.get()) || {};
  progress.trainer = progress.trainer || { attempted: 0, correct: 0 };
  var streak = 0;
  var filter = "All";
  var level = "easy";
  var queue = [];
  var index = 0;
  var answered = false;
  var roundAttempted = 0;
  var roundCorrect = 0;

  function saveProgress() {
    if (ACM.progress && ACM.progress.save) ACM.progress.save(progress);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function levelLabel(lv) { return LABELS[lv] || lv; }

  function isLevelUnlocked(lv) {
    if (filter === "All") return true;
    return ACM.progress.isLevelUnlocked(filter, lv);
  }

  function renderLevelTabs() {
    if (!levelTabsEl) return;
    levelTabsEl.innerHTML = "";
    LEVELS.forEach(function (lv) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn " + (level === lv ? "btn-primary" : "btn-ghost");
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", level === lv ? "true" : "false");
      var locked = filter !== "All" && !isLevelUnlocked(lv);
      btn.disabled = locked;
      btn.textContent = levelLabel(lv) + (locked ? " (locked)" : "");
      btn.addEventListener("click", function () {
        level = lv;
        buildQueue();
        renderScore();
        renderQuestion();
        renderLevelTabs();
      });
      levelTabsEl.appendChild(btn);
    });
    if (levelNoteEl) {
      if (filter === "All") {
        levelNoteEl.textContent = "Pick a language to practise one level at a time. Levels unlock in order — pass a level (60% or more) to unlock the next one.";
      } else {
        var unlocked = ACM.progress.unlockedLevel(filter);
        levelNoteEl.textContent = "Your " + filter + " level: " + levelLabel(unlocked) + " unlocked. Pass " + levelLabel(level) + " (60% or more) to unlock the next level.";
      }
    }
  }

  function buildQueue() {
    var pool = data.filter(function (s) {
      var langOk = filter === "All" || s.lang === filter;
      var levelOk = filter === "All" || s.level === level;
      return langOk && levelOk;
    });
    queue = shuffleToggle && shuffleToggle.checked ? shuffle(pool) : pool;
    index = 0;
    answered = false;
    roundAttempted = 0;
    roundCorrect = 0;
  }

  function renderScore() {
    var t = progress.trainer;
    scoreText.textContent = "Score: " + t.correct + " correct out of " + t.attempted + " attempted \u00b7 Streak: " + streak +
      " \u00b7 This round: " + roundCorrect + " / " + roundAttempted;
    var pct = t.attempted > 0 ? Math.round((t.correct / t.attempted) * 100) : 0;
    progressFill.style.width = pct + "%";
    progressBar.setAttribute("aria-valuenow", String(pct));
  }

  function esc(s) {
    return (ACM.esc ? ACM.esc(s) : String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"));
  }

  function renderQuestion() {
    feedbackArea.innerHTML = "";
    nextBtn.disabled = true;
    answered = false;
    if (queue.length === 0) {
      questionArea.innerHTML = '<div class="empty-state"><p>No questions in this category yet.</p></div>';
      return;
    }
    var q = queue[index];
    var html = '<p><span class="badge">' + esc(q.lang) + '</span> ' +
      '<span class="badge">' + esc(levelLabel(q.level || "easy")) + '</span> ' +
      '<span class="badge">Question ' + (index + 1) + ' of ' + queue.length + '</span></p>' +
      '<pre class="code-block">' + esc(q.code) + '</pre>' +
      '<p><strong>' + esc(q.question) + '</strong></p>' +
      '<div class="grid" id="options-grid" role="group" aria-label="Answer options">';
    q.options.forEach(function (opt, i) {
      html += '<button type="button" class="btn btn-ghost option-btn" data-index="' + i +
        '" style="white-space: pre-line; text-align: left;">' + esc(opt) + '</button>';
    });
    html += '</div>';
    questionArea.innerHTML = html;
    var buttons = questionArea.querySelectorAll(".option-btn");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () { answer(parseInt(btn.getAttribute("data-index"), 10)); });
    });
  }

  function maybeRecordPass() {
    if (filter === "All" || roundAttempted === 0) return;
    var pct = Math.round((roundCorrect / roundAttempted) * 100);
    if (pct >= 60) {
      var already = ACM.progress.passedLevel(filter, level);
      ACM.progress.recordLevelPass(filter, level);
      progress = ACM.progress.get();
      if (!already) {
        var nextIdx = LEVELS.indexOf(level) + 1;
        var msg = "Level passed (" + pct + "%) — " + levelLabel(level) + " complete!";
        if (nextIdx < LEVELS.length) msg += " " + levelLabel(LEVELS[nextIdx]) + " is now unlocked.";
        if (ACM.toast) ACM.toast(msg);
      }
    }
  }

  function answer(choice) {
    if (answered || queue.length === 0) return;
    answered = true;
    var q = queue[index];
    var correct = choice === q.answer;
    progress.trainer.attempted += 1;
    roundAttempted += 1;
    if (correct) {
      progress.trainer.correct += 1;
      roundCorrect += 1;
      streak += 1;
    } else {
      streak = 0;
    }
    saveProgress();
    renderScore();

    var buttons = questionArea.querySelectorAll(".option-btn");
    buttons.forEach(function (btn, i) {
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("btn-primary");
    });

    feedbackArea.innerHTML =
      '<p><strong>' + (correct ? "Correct." : "Not quite — the correct answer is: " + esc(q.options[q.answer])) + '</strong></p>' +
      '<p>Verified output: <code>' + esc(q.options[q.answer]) + '</code></p>' +
      '<p>' + esc(q.explain) + '</p>';
    nextBtn.disabled = false;
    nextBtn.focus({ preventScroll: true });
    if (ACM.toast) ACM.toast(correct ? "Correct — streak " + streak : "Wrong answer — see the explanation");
  }

  function next() {
    index += 1;
    if (index >= queue.length) {
      maybeRecordPass();
      if (ACM.toast) ACM.toast("Round complete — " + roundCorrect + " correct out of " + roundAttempted + " in this round.");
      buildQueue();
      renderLevelTabs();
    }
    renderQuestion();
  }

  document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      filter = tab.getAttribute("data-lang");
      document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      // Keep the current level if it is unlocked for the new language.
      if (filter !== "All" && !ACM.progress.isLevelUnlocked(filter, level)) {
        level = ACM.progress.unlockedLevel(filter);
      }
      buildQueue();
      renderScore();
      renderQuestion();
      renderLevelTabs();
    });
  });

  if (shuffleToggle) {
    shuffleToggle.addEventListener("change", function () {
      buildQueue();
      renderQuestion();
    });
  }
  if (restartBtn) {
    restartBtn.addEventListener("click", function () {
      buildQueue();
      renderQuestion();
      if (ACM.toast) ACM.toast("Trainer restarted.");
    });
  }
  nextBtn.addEventListener("click", next);

  // Starting level from the level test (or Easy by default).
  level = ACM.progress.startLevel() || "easy";

  if (data.length === 0) {
    questionArea.innerHTML = '<div class="empty-state"><p>Trainer data could not be loaded.</p></div>';
  } else {
    buildQueue();
    renderScore();
    renderQuestion();
    renderLevelTabs();
  }
})();
