/* js/mock.js — mock tests + interviews page (v2.5.0).
   80 timed tests: 16 paths x 5 levels (Easy, Intermediate, Hard, Pro,
   Extraordinary), 5 questions in 10 minutes each. A level unlocks
   after passing the previous one (60% or more). Passing a mock test
   records the level pass, which also counts towards the exam practice
   set. Auto-submit at 0:00, score screen with per-question review,
   results saved via ACM.progress.recordMock.
   Interviews: 20 expandable Q&A cards. (v2.4.1: the AI Interviewer
   button was removed — it only showed a toast and the feature did
   not exist. Nothing is Pro-locked now; Pro only removes ads.) */
(function () {
  "use strict";

  var pickerEl = document.getElementById("test-picker");
  var testEl = document.getElementById("test-area");
  var resultEl = document.getElementById("result-area");
  var interviewEl = document.getElementById("interview-list");
  var filterEl = document.getElementById("interview-filter");

  var currentTest = null;
  var timerId = null;
  var secondsLeft = 0;

  function formatTime(totalSeconds) {
    var m = Math.floor(totalSeconds / 60);
    var s = totalSeconds % 60;
    return (m < 10 ? "0" + m : "" + m) + ":" + (s < 10 ? "0" + s : "" + s);
  }

  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function levelLabel(lv) {
    return (ACM.levelLabels && ACM.levelLabels[lv]) || lv;
  }

  function renderPicker() {
    pickerEl.innerHTML = "";
    ACM_DATA_MOCK.forEach(function (test) {
      var unlocked = ACM.progress.isLevelUnlocked(test.lang, test.level);
      var passed = ACM.progress.passedLevel(test.lang, test.level);
      var card = document.createElement("article");
      card.className = "card";
      card.innerHTML =
        "<h3>" + ACM.esc(test.title) + "</h3>" +
        "<p>" + test.questions.length + " questions &middot; " + test.minutes + " minutes</p>" +
        "<p>" + (passed ? "Passed — you can retake it any time." :
          unlocked ? "Answer all questions, then submit. The timer submits automatically at 0:00. Pass with 60% or more to unlock the next level." :
          "Locked — pass the previous level for " + ACM.esc(test.lang) + " first.") + "</p>";
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-primary";
      btn.textContent = unlocked ? "Start " + test.title : levelLabel(test.level) + " locked";
      btn.disabled = !unlocked;
      btn.addEventListener("click", function () { startTest(test); });
      card.appendChild(btn);
      pickerEl.appendChild(card);
    });
  }

  function startTest(test) {
    stopTimer();
    currentTest = test;
    secondsLeft = test.minutes * 60;
    resultEl.innerHTML = "";
    resultEl.hidden = true;
    pickerEl.hidden = true;

    testEl.hidden = false;
    testEl.innerHTML = "";

    var head = document.createElement("div");
    head.innerHTML = "<h2>" + ACM.esc(test.title) + "</h2>";
    var timerP = document.createElement("p");
    timerP.innerHTML = "Time left: <strong id=\"mock-timer\">" + formatTime(secondsLeft) + "</strong>";
    head.appendChild(timerP);
    testEl.appendChild(head);

    var form = document.createElement("form");
    form.id = "mock-form";

    test.questions.forEach(function (question, qi) {
      var fieldset = document.createElement("fieldset");
      fieldset.className = "card";
      var legend = document.createElement("legend");
      legend.textContent = "Question " + (qi + 1) + " of " + test.questions.length;
      fieldset.appendChild(legend);
      var qText = document.createElement("p");
      qText.innerHTML = "<strong>" + ACM.esc(question.q) + "</strong>";
      fieldset.appendChild(qText);

      question.options.forEach(function (option, oi) {
        var label = document.createElement("label");
        label.style.display = "block";
        var radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "q" + qi;
        radio.value = String(oi);
        label.appendChild(radio);
        label.appendChild(document.createTextNode(" " + option));
        fieldset.appendChild(label);
      });

      form.appendChild(fieldset);
    });

    var submitBtn = document.createElement("button");
    submitBtn.type = "submit";
    submitBtn.className = "btn btn-primary";
    submitBtn.textContent = "Submit test";
    form.appendChild(submitBtn);

    var cancelBtn = document.createElement("button");
    cancelBtn.type = "button";
    cancelBtn.className = "btn btn-ghost";
    cancelBtn.textContent = "Quit test";
    cancelBtn.addEventListener("click", function () {
      stopTimer();
      testEl.hidden = true;
      testEl.innerHTML = "";
      pickerEl.hidden = false;
      currentTest = null;
      ACM.toast("Test quit. No result was saved.");
    });
    form.appendChild(cancelBtn);

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      submitTest(false);
    });

    testEl.appendChild(form);
    /* The test renders below the picker cards, so bring it into view at
       once — otherwise it sits hidden below the fold on Start. */
    testEl.scrollIntoView();

    timerId = setInterval(function () {
      secondsLeft -= 1;
      var timerNode = document.getElementById("mock-timer");
      if (timerNode) timerNode.textContent = formatTime(Math.max(0, secondsLeft));
      if (secondsLeft <= 0) {
        ACM.toast("Time is up — your test was submitted automatically.");
        submitTest(true);
      }
    }, 1000);
  }

  function collectAnswers() {
    var answers = [];
    currentTest.questions.forEach(function (_q, qi) {
      var checked = document.querySelector("input[name=\"q" + qi + "\"]:checked");
      answers.push(checked ? parseInt(checked.value, 10) : null);
    });
    return answers;
  }

  function submitTest(auto) {
    stopTimer();
    if (!currentTest) return;
    var test = currentTest;
    var answers = collectAnswers();
    var score = 0;
    test.questions.forEach(function (question, qi) {
      if (answers[qi] === question.answer) score += 1;
    });

    ACM.progress.recordMock({
      test: test.title,
      score: score,
      total: test.questions.length,
      date: new Date().toISOString()
    });

    var pct = test.questions.length ? Math.round((score / test.questions.length) * 100) : 0;
    var passed = pct >= 60;
    var unlockMsg = "";
    if (passed) {
      var already = ACM.progress.passedLevel(test.lang, test.level);
      ACM.progress.recordLevelPass(test.lang, test.level);
      if (!already) {
        var levels = ACM.levels || [];
        var nextIdx = levels.indexOf(test.level) + 1;
        if (nextIdx < levels.length) {
          unlockMsg = " " + levelLabel(levels[nextIdx]) + " for " + test.lang + " is now unlocked.";
        }
      }
    }

    testEl.hidden = true;
    testEl.innerHTML = "";
    pickerEl.hidden = false;
    currentTest = null;

    resultEl.hidden = false;
    resultEl.innerHTML = "";
    var head = document.createElement("div");
    head.innerHTML =
      "<h2>Your result: " + score + " / " + test.questions.length + " (" + pct + "%)</h2>" +
      "<p>" + (auto ? "Submitted automatically when the time ran out. " : "") +
      (passed ? "Passed — 60% or more." + unlockMsg : "Not passed — you need 60% or more to unlock the next level. Try again after more practice.") +
      " Review each question below — the correct answer and explanation are shown.</p>";
    resultEl.appendChild(head);

    test.questions.forEach(function (question, qi) {
      var card = document.createElement("article");
      card.className = "card";
      var given = answers[qi];
      var correct = given === question.answer;
      var givenText = given === null ? "No answer given" : question.options[given];
      card.innerHTML =
        "<p><strong>Question " + (qi + 1) + ": " + ACM.esc(question.q) + "</strong></p>" +
        "<p style=\"color: var(--" + (correct ? "success" : "danger") + ");\"><strong>" + (correct ? "Correct" : "Wrong") + "</strong> — Your answer: " + ACM.esc(givenText) + "</p>" +
        "<p>Correct answer: " + ACM.esc(question.options[question.answer]) + "</p>" +
        "<p>" + ACM.esc(question.explain) + "</p>";
      resultEl.appendChild(card);
    });

    var againBtn = document.createElement("button");
    againBtn.type = "button";
    againBtn.className = "btn btn-primary";
    againBtn.textContent = "Take another test";
    againBtn.addEventListener("click", function () {
      resultEl.hidden = true;
      resultEl.innerHTML = "";
      renderPicker();
      document.getElementById("mock-tests").scrollIntoView();
    });
    resultEl.appendChild(againBtn);
    resultEl.scrollIntoView();
  }

  function renderInterviews(filter) {
    interviewEl.innerHTML = "";
    var shown = ACM_DATA_INTERVIEWS.filter(function (item) {
      return filter === "All" || item.tag === filter;
    });
    if (shown.length === 0) {
      var empty = document.createElement("p");
      empty.className = "empty-state";
      empty.textContent = "No interview questions in this category yet.";
      interviewEl.appendChild(empty);
      return;
    }
    shown.forEach(function (item) {
      var details = document.createElement("details");
      details.className = "card";
      var summary = document.createElement("summary");
      summary.innerHTML = ACM.esc(item.q) + " <span class=\"badge\" style=\"margin-left: 0.5rem;\">" + ACM.esc(item.tag) + "</span>";
      details.appendChild(summary);
      var answer = document.createElement("p");
      answer.innerHTML = "<strong>Model answer:</strong> " + ACM.esc(item.answer);
      details.appendChild(answer);
      interviewEl.appendChild(details);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    ACM.nav.render();
    renderPicker();
    renderInterviews("All");

    filterEl.addEventListener("change", function () {
      renderInterviews(filterEl.value);
    });
  });
})();
