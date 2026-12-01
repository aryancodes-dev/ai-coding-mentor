/* AI Coding Mentor — Predict the Output Trainer.
   Uses the shared ACM contract from js/app.js and the data in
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

  var progress = (ACM.progress && ACM.progress.get()) || {};
  progress.trainer = progress.trainer || { attempted: 0, correct: 0 };
  var streak = 0;
  var filter = "All";
  var queue = [];
  var index = 0;
  var answered = false;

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

  function buildQueue() {
    var pool = filter === "All" ? data.slice() : data.filter(function (s) { return s.lang === filter; });
    queue = shuffleToggle && shuffleToggle.checked ? shuffle(pool) : pool;
    index = 0;
    answered = false;
  }

  function renderScore() {
    var t = progress.trainer;
    scoreText.textContent = "Score: " + t.correct + " correct out of " + t.attempted + " attempted \u00b7 Streak: " + streak;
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

  function answer(choice) {
    if (answered || queue.length === 0) return;
    answered = true;
    var q = queue[index];
    var correct = choice === q.answer;
    progress.trainer.attempted += 1;
    if (correct) {
      progress.trainer.correct += 1;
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
    nextBtn.focus();
    if (ACM.toast) ACM.toast(correct ? "Correct — streak " + streak : "Wrong answer — see the explanation");
  }

  function next() {
    index += 1;
    if (index >= queue.length) {
      if (ACM.toast) ACM.toast("Round complete — " + progress.trainer.correct + " correct out of " + progress.trainer.attempted + " attempted.");
      buildQueue();
    }
    renderQuestion();
  }

  document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (tab) {
    tab.addEventListener("click", function () {
      filter = tab.getAttribute("data-lang");
      document.querySelectorAll("#lang-tabs [data-lang]").forEach(function (t) {
        t.setAttribute("aria-selected", t === tab ? "true" : "false");
      });
      buildQueue();
      renderScore();
      renderQuestion();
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

  if (data.length === 0) {
    questionArea.innerHTML = '<div class="empty-state"><p>Trainer data could not be loaded.</p></div>';
  } else {
    buildQueue();
    renderScore();
    renderQuestion();
  }
})();
