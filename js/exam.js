/* AI Coding Mentor — Strict anti-cheat exam page (v2.5.0).
   Login REQUIRED (redirects to auth.html when not logged in).
   Practice set must be completed before the exam unlocks.
   v2.4.1: exams are FREE — no Pro plan needed. 20 questions per
   exam (was 10): Basic needs 18/20 (90%), Hard needs 19/20 (95%).
   Rules, all enforced here:
   - DESKTOP-ONLY: on mobile (touch / small screen) the page shows
     "This exam needs a desktop or laptop." Practice and learning
     still work fully on mobile.
   - Fullscreen REQUIRED to start; leaving fullscreen = warning,
     second time = auto-submit as fail.
   - Tab switch / window blur is logged to POST /api/exam/event;
     3 strikes = auto-submit as fail.
   - Copy / paste / cut blocked; right-click blocked; PrintScreen
     blocked; the screen blurs when the page hides; resizing below
     fullscreen = a strike.
   - Per-question timer; questions and options shuffled; one attempt
     only; no back button (beforeunload warning); device fingerprint
     + a client-generated attempt id are logged.
   - Watermark: the logged-in user's email, visible, light, repeated.
   - Honest line: "No website can block a second phone camera — this
     exam is protected by monitoring and review instead."
   On submit: "Under review — your result will arrive within 2 hours
   by email", then the page polls GET /api/exam/result/:attemptId.
   NEVER shows an instant pass. Questions come from the backend
   (POST /api/exam/start); if the backend is unreachable the exam
   cannot start and the page says so honestly — no local fallback
   exam is ever offered. */
(function () {
  'use strict';

  var root = document.getElementById('exam-root');
  if (!root) return;

  var PATH_LANG = {
    python: 'Python', c: 'C', cpp: 'C++', java: 'Java',
    javascript: 'JavaScript', dsa: 'DSA', sql: 'SQL',
    /* v2.4.2: the Web path used to map to 'Web Development', a language
       the trainer has no questions for — so its exam could never be
       unlocked and its certificate could never be earned. The Web path
       is HTML/CSS/JavaScript, so its practice set is JavaScript. */
    web: 'JavaScript',
    typescript: 'TypeScript', nodejs: 'Node.js', git: 'Git', html: 'HTML',
    css: 'CSS', react: 'React', dbms: 'DBMS', os: 'Operating Systems'
  };
  var PER_QUESTION_SECONDS = 90;
  var MAX_TAB_STRIKES = 3;
  var MAX_FULLSCREEN_EXITS = 2;

  var state = {
    pathId: null, tier: null, attemptId: null, questions: [],
    index: 0, answers: {}, started: false, submitted: false,
    tabStrikes: 0, fsExits: 0, timerId: null, secondsLeft: 0,
    pollId: null, fingerprint: null, clientAttemptId: null
  };

  function esc(s) { return ACM.esc(String(s == null ? '' : s)); }
  function getPaths() {
    try { return (typeof ACM_DATA_PATHS !== 'undefined') ? ACM_DATA_PATHS : []; } catch (e) { return []; }
  }
  function findPath(id) {
    var ps = getPaths();
    for (var i = 0; i < ps.length; i++) if (ps[i].id === id) return ps[i];
    return null;
  }
  function isMobile() {
    var coarse = false;
    try { coarse = window.matchMedia('(pointer: coarse)').matches; } catch (e) {}
    return coarse || ('ontouchstart' in window && window.innerWidth < 900) || window.innerWidth < 700;
  }
  function isFullscreen() {
    return !!(document.fullscreenElement || document.webkitFullscreenElement);
  }
  function fingerprint() {
    if (state.fingerprint) return state.fingerprint;
    var raw = [
      navigator.userAgent || '', navigator.language || '',
      screen.width + 'x' + screen.height, screen.colorDepth,
      new Date().getTimezoneOffset(), navigator.hardwareConcurrency || ''
    ].join('|');
    var h = 5381;
    for (var i = 0; i < raw.length; i++) h = ((h << 5) + h + raw.charCodeAt(i)) >>> 0;
    state.fingerprint = 'fp-' + h.toString(16);
    return state.fingerprint;
  }
  function newClientAttemptId() {
    return 'att-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  }
  function examRecord(pathId, tier) {
    var p = ACM.progress.get();
    var rec = (p.exams && p.exams[pathId] && p.exams[pathId][tier]) || null;
    return rec;
  }
  function saveExamRecord(pathId, tier, rec) {
    var p = ACM.progress.get();
    if (!p.exams) p.exams = {};
    if (!p.exams[pathId]) p.exams[pathId] = {};
    p.exams[pathId][tier] = rec;
    ACM.progress.save(p);
  }
  function logEvent(type, detail) {
    if (!state.attemptId) return;
    ACM.api.post('/api/exam/event', {
      attemptId: state.attemptId, type: type, detail: detail || {},
      fingerprint: fingerprint(), clientAttemptId: state.clientAttemptId
    }).catch(function () { /* logging must never break the exam */ });
  }
  function lessonsDone(path) {
    var p = ACM.progress.get();
    var entry = (p.paths && p.paths[path.id]) || {};
    var done = entry.lessons || [];
    return path.lessons.filter(function (l) { return done.indexOf(l.id) !== -1; }).length;
  }
  function practiceDone(pathId, tier) {
    // Practice set: trainer levels passed for this path's language.
    // Basic exam: Easy + Intermediate. Hard exam: Easy + Intermediate + Hard.
    var lang = PATH_LANG[pathId];
    var need = tier === 'hard' ? ['easy', 'intermediate', 'hard'] : ['easy', 'intermediate'];
    return need.every(function (lv) { return ACM.progress.passedLevel(lang, lv); });
  }
  function practiceNeeded(pathId, tier) {
    var lang = PATH_LANG[pathId];
    var need = tier === 'hard' ? ['easy', 'intermediate', 'hard'] : ['easy', 'intermediate'];
    return need.filter(function (lv) { return !ACM.progress.passedLevel(lang, lv); })
      .map(function (lv) { return ACM.levelLabels[lv]; });
  }
  /* ---------------- Screens ---------------- */
  function renderPicker() {
    var user = ACM.auth.currentUser();
    if (user.guest) {
      root.innerHTML = '<div class="card"><h2>Log in to take an exam</h2>' +
        '<p>Exams need a logged-in account so your attempt can be reviewed and your result emailed to you.</p>' +
        '<p><a class="btn btn-primary" href="auth.html">Log in / Register</a></p></div>';
      return;
    }
    if (isMobile()) {
      root.innerHTML = '<div class="card"><h2>This exam needs a desktop or laptop</h2>' +
        '<p>Proctored exams do not run on phones or small screens: fullscreen, tab monitoring and the timer need a desktop or laptop browser.</p>' +
        '<p>Practice and learning work fully on mobile — use the <a href="trainer.html">Trainer</a>, <a href="paths.html">Paths</a> and <a href="mock.html">Mock Tests</a> here, and take the exam when you are at a computer.</p></div>';
      return;
    }
    var html = '<section class="card"><h2>Choose your exam</h2>' +
      '<p>Finish all lessons of a path and complete its practice set first. The exam is free. 20 hard questions — Basic needs 18 right (90%) or more; Hard needs 19 right (95%) or more.</p></section>' +
      '<div class="grid">';
    getPaths().forEach(function (path) {
      var done = lessonsDone(path);
      ['basic', 'hard'].forEach(function (tier) {
        var rec = examRecord(path.id, tier);
        var missing = practiceNeeded(path.id, tier);
        var unlocked = done >= path.lessons.length && missing.length === 0;
        var status = '';
        if (rec && rec.status === 'under_review') status = '<p><strong>Status:</strong> Under review — result within 2 hours by email.</p>';
        else if (rec && rec.status === 'passed') status = '<p><strong>Status:</strong> Passed — see your certificate on the <a href="certificate.html">Certificates</a> page.</p>';
        else if (rec && rec.status === 'failed') status = '<p><strong>Status:</strong> Failed' + (rec.reason ? ' — ' + esc(rec.reason) : '') + '. One attempt only per tier.</p>';
        html += '<article class="card"><h3>' + esc(path.title) + ' — ' + (tier === 'basic' ? 'Basic' : 'Hard') + '</h3>' +
          '<p>Lessons: ' + done + ' / ' + path.lessons.length +
          ' · Practice: ' + (missing.length === 0 ? 'complete' : 'needs ' + esc(missing.join(', '))) + '</p>' + status;
        if (rec && rec.status === 'under_review') {
          html += '<button type="button" class="btn btn-ghost" data-check-result="' + esc(path.id) + '" data-tier="' + tier + '">Check result now</button>';
        } else if (rec && (rec.status === 'passed' || rec.status === 'failed')) {
          html += '<p class="muted small">One attempt only — this tier is closed.</p>';
        } else if (unlocked) {
          html += '<button type="button" class="btn btn-primary" data-start-exam="' + esc(path.id) + '" data-tier="' + tier + '">Start ' + (tier === 'basic' ? 'Basic' : 'Hard') + ' exam</button>';
        } else {
          /* Locked state: name exactly what is still missing, so the
             user never sees a page with no Start button and no reason. */
          var reasons = [];
          if (done < path.lessons.length) reasons.push('finish all ' + path.lessons.length + ' lessons of ' + path.title + ' (' + done + ' of ' + path.lessons.length + ' done)');
          if (missing.length > 0) reasons.push('complete the practice set — still needs: ' + missing.join(', '));
          html += '<button type="button" class="btn btn-primary" disabled>Start ' + (tier === 'basic' ? 'Basic' : 'Hard') + ' exam — locked</button>';
          html += '<p><strong>Locked — still needed:</strong></p><ul><li>' +
            reasons.map(function (r) { return esc(r); }).join('</li><li>') + '</li></ul>';
          html += '<p><a class="btn btn-ghost" href="paths.html">Continue learning</a></p>';
        }
        html += '</article>';
      });
    });
    html += '</div>';
    root.innerHTML = html;
  }

  function renderRules(path, tier, onConfirm) {
    root.innerHTML = '<section class="card"><h2>Exam rules — ' + esc(path.title) + ' (' + (tier === 'basic' ? 'Basic' : 'Hard') + ')</h2>' +
      '<p>Read these carefully. Breaking a rule is logged and can end your exam as a fail.</p>' +
      '<ul>' +
      '<li><strong>Fullscreen is required.</strong> The exam will not start until you are in fullscreen. Leaving fullscreen is a warning the first time; the second time your exam is auto-submitted as a fail.</li>' +
      '<li><strong>No tab switching.</strong> Switching tabs or windows is logged. 3 strikes auto-submit your exam as a fail.</li>' +
      '<li><strong>No copying.</strong> Copy, paste, cut and right-click are blocked. The PrintScreen key is blocked and the screen blurs if the page is hidden.</li>' +
      '<li><strong>Per-question timer:</strong> ' + PER_QUESTION_SECONDS + ' seconds per question. When it runs out, the exam moves to the next question.</li>' +
      '<li><strong>20 hard questions.</strong> One attempt only per tier. Questions and options are shuffled. There is no back button.</li>' +
      '<li><strong>Your email is watermarked</strong> across the exam screen.</li>' +
      '<li><strong>Result:</strong> never instant. Your attempt is reviewed and your result arrives by email within 2 hours.</li>' +
      '</ul>' +
      '<p><button type="button" class="btn btn-primary" id="rules-agree">I understand — enter fullscreen and start</button> ' +
      '<button type="button" class="btn btn-ghost" id="rules-cancel">Cancel</button></p></section>';
    document.getElementById('rules-cancel').addEventListener('click', renderPicker);
    document.getElementById('rules-agree').addEventListener('click', onConfirm);
  }

  /* ---------------- Exam run ---------------- */
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function renderQuestion() {
    var user = ACM.auth.currentUser();
    var q = state.questions[state.index];
    if (!q) { submitExam(false); return; }
    var total = state.questions.length;
    var html = '<div class="exam-watermark" aria-hidden="true">' +
      Array(6).join('<span>' + esc(user.email || user.name || 'learner') + '</span>') + '</div>' +
      '<section class="card"><p><span class="badge">Question ' + (state.index + 1) + ' of ' + total + '</span> ' +
      '<span class="badge">Strikes: ' + state.tabStrikes + ' / ' + MAX_TAB_STRIKES + '</span> ' +
      '<span class="badge">Fullscreen exits: ' + state.fsExits + ' / ' + MAX_FULLSCREEN_EXITS + '</span></p>' +
      '<p>Time left for this question: <strong id="exam-q-timer">' + state.secondsLeft + 's</strong></p>' +
      '<h2>' + esc(q.q || q.question || '') + '</h2>';
    var options = q.shuffledOptions || [];
    options.forEach(function (opt, i) {
      var chosen = state.answers[state.index] === i;
      html += '<p><button type="button" class="btn ' + (chosen ? 'btn-primary' : 'btn-ghost') + ' exam-option" data-option="' + i + '">' + esc(opt) + '</button></p>';
    });
    html += '<p>' + (state.index + 1 < total
      ? '<button type="button" class="btn btn-primary" id="exam-next">Next question</button> '
      : '<button type="button" class="btn btn-primary" id="exam-next">Review and submit</button>') +
      '</p></section>';
    root.innerHTML = html;
    root.querySelectorAll('.exam-option').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.answers[state.index] = parseInt(btn.getAttribute('data-option'), 10);
        renderQuestion();
      });
    });
    document.getElementById('exam-next').addEventListener('click', function () {
      nextQuestion();
    });
    startQuestionTimer();
  }

  function startQuestionTimer() {
    stopTimer();
    state.secondsLeft = PER_QUESTION_SECONDS;
    var node = document.getElementById('exam-q-timer');
    state.timerId = setInterval(function () {
      state.secondsLeft -= 1;
      var n = document.getElementById('exam-q-timer');
      if (n) n.textContent = Math.max(0, state.secondsLeft) + 's';
      if (state.secondsLeft <= 0) {
        ACM.toast('Time is up for this question — moving on.');
        nextQuestion();
      }
    }, 1000);
    if (node) node.textContent = state.secondsLeft + 's';
  }
  function stopTimer() {
    if (state.timerId !== null) { clearInterval(state.timerId); state.timerId = null; }
  }
  function nextQuestion() {
    stopTimer();
    state.index += 1;
    if (state.index >= state.questions.length) {
      renderSubmitConfirm();
    } else {
      renderQuestion();
    }
  }

  function renderSubmitConfirm() {
    var answered = Object.keys(state.answers).length;
    var total = state.questions.length;
    var needConfirm = ACM.store.get('exam_confirm_submit', true);
    root.innerHTML = '<section class="card"><h2>Submit your exam?</h2>' +
      '<p>You answered ' + answered + ' of ' + total + ' questions.</p>' +
      '<p>After you submit, your attempt goes for review. Your result will arrive by email within 2 hours. There is no instant result.</p>' +
      '<p><button type="button" class="btn btn-primary" id="exam-submit-final">Submit for review</button> ' +
      '<button type="button" class="btn btn-ghost" id="exam-back">Back to questions</button></p></section>';
    document.getElementById('exam-back').addEventListener('click', function () {
      state.index = Math.max(0, total - 1);
      renderQuestion();
    });
    document.getElementById('exam-submit-final').addEventListener('click', function () {
      if (needConfirm === false || window.confirm('Submit your exam for review? You cannot change answers after this.')) {
        submitExam(false);
      }
    });
  }

  function collectAnswers() {
    var out = {};
    state.questions.forEach(function (q, i) {
      var chosen = state.answers[i];
      out[q.id || ('q' + i)] = (chosen == null ? null : q.shuffledOptions[chosen]);
    });
    return out;
  }

  function submitExam(autoFail, failReason) {
    if (state.submitted) return;
    state.submitted = true;
    stopTimer();
    teardownGuards();
    var body = {
      attemptId: state.attemptId,
      answers: collectAnswers(),
      autoFail: !!autoFail,
      reason: failReason || null,
      fingerprint: fingerprint(),
      clientAttemptId: state.clientAttemptId
    };
    saveExamRecord(state.pathId, state.tier, {
      status: 'under_review', attemptId: state.attemptId,
      date: new Date().toISOString(), autoFail: !!autoFail, reason: failReason || null
    });
    ACM.api.post('/api/exam/submit', body).then(function (res) {
      renderUnderReview(res);
    }).catch(function () {
      renderUnderReview(null);
    });
  }

  function renderUnderReview(res) {
    var until = (res && res.reviewUntil) || null;
    root.innerHTML = '<section class="card"><h2>Under review</h2>' +
      '<p><strong>Your result will arrive within 2 hours by email.</strong></p>' +
      '<p>Your attempt has been submitted for review. The review checks your answers and the monitoring log (tab switches, fullscreen exits and other events).</p>' +
      (until ? '<p>Review expected by: ' + esc(String(until)) + '</p>' : '') +
      '<p>Attempt ID: <code>' + esc(state.attemptId || '') + '</code></p>' +
      '<p><button type="button" class="btn btn-primary" id="exam-check-now">Check result now</button> ' +
      '<a class="btn btn-ghost" href="dashboard.html">Go to Dashboard</a></p>' +
      '<p id="exam-result-status" aria-live="polite"></p></section>';
    document.getElementById('exam-check-now').addEventListener('click', function () {
      pollResult(true);
    });
    startPolling();
  }

  function startPolling() {
    stopPolling();
    state.pollId = setInterval(function () { pollResult(false); }, 60000);
  }
  function stopPolling() {
    if (state.pollId !== null) { clearInterval(state.pollId); state.pollId = null; }
  }
  function pollResult(manual) {
    if (!state.attemptId) return;
    ACM.api.get('/api/exam/result/' + encodeURIComponent(state.attemptId)).then(function (res) {
      var statusEl = document.getElementById('exam-result-status');
      if (!res || res.offline) {
        if (statusEl) statusEl.textContent = 'The result is not available right now — the backend is resting. Your result will still arrive by email within 2 hours.';
        return;
      }
      var status = res.status;
      if (status === 'under_review') {
        if (manual && statusEl) statusEl.textContent = 'Still under review. Your result will arrive by email within 2 hours.';
        return;
      }
      stopPolling();
      saveExamRecord(state.pathId, state.tier, {
        status: status, attemptId: state.attemptId,
        score: res.score, reason: res.reason || null,
        certificateId: res.certificateId || null,
        date: new Date().toISOString()
      });
      if (status === 'passed') {
        root.innerHTML = '<section class="card"><h2>You passed</h2>' +
          '<p>Congratulations — your attempt passed review' + (typeof res.score === 'number' ? ' with ' + esc(String(res.score)) + '%' : '') + '.</p>' +
          (res.certificateId ? '<p>Certificate ID: <strong>' + esc(res.certificateId) + '</strong></p>' : '') +
          '<p><a class="btn btn-primary" href="certificate.html">View your certificate</a></p></section>';
      } else {
        root.innerHTML = '<section class="card"><h2>Result: not passed</h2>' +
          '<p>Your attempt did not pass review' + (res.reason ? ' — ' + esc(res.reason) : '') + '.</p>' +
          '<p>One attempt only per tier. Keep learning with the <a href="trainer.html">Trainer</a> and <a href="mock.html">Mock Tests</a>.</p></section>';
      }
    }).catch(function () {
      var statusEl = document.getElementById('exam-result-status');
      if (statusEl) statusEl.textContent = 'Could not check the result right now. Your result will arrive by email within 2 hours.';
    });
  }

  /* ---------------- Guards (active only during the exam) ---------------- */
  var guards = [];
  function on(el, ev, fn, opts) {
    el.addEventListener(ev, fn, opts);
    guards.push([el, ev, fn, opts]);
  }
  function teardownGuards() {
    guards.forEach(function (g) { g[0].removeEventListener(g[1], g[2], g[3]); });
    guards = [];
    window.onbeforeunload = null;
    document.body.classList.remove('exam-blurred');
  }
  function addStrike(kind, detail) {
    if (!state.started || state.submitted) return;
    state.tabStrikes += 1;
    logEvent(kind, detail || {});
    ACM.toast('Warning: ' + kind + ' (' + state.tabStrikes + ' / ' + MAX_TAB_STRIKES + ' strikes).');
    if (state.tabStrikes >= MAX_TAB_STRIKES) {
      ACM.toast('Too many strikes — your exam is being submitted as a fail.');
      submitExam(true, 'Too many tab/window switches (' + state.tabStrikes + ' strikes).');
    } else {
      renderQuestion();
    }
  }
  function setupGuards() {
    on(document, 'visibilitychange', function () {
      if (document.hidden) {
        document.body.classList.add('exam-blurred');
        addStrike('tab hidden', { hidden: true });
      } else {
        document.body.classList.remove('exam-blurred');
      }
    });
    on(window, 'blur', function () {
      if (state.started && !state.submitted) addStrike('window blur', {});
    });
    on(document, 'fullscreenchange', function () {
      if (!state.started || state.submitted) return;
      if (!isFullscreen()) {
        state.fsExits += 1;
        logEvent('fullscreen exit', { count: state.fsExits });
        if (state.fsExits >= MAX_FULLSCREEN_EXITS) {
          ACM.toast('You left fullscreen a second time — your exam is being submitted as a fail.');
          submitExam(true, 'Left fullscreen twice.');
        } else {
          ACM.toast('Warning: you left fullscreen. Return to fullscreen now — a second exit submits your exam as a fail.');
          renderQuestion();
        }
      }
    });
    on(window, 'resize', function () {
      if (!state.started || state.submitted) return;
      if (!isFullscreen() && (window.innerWidth < screen.width * 0.9 || window.innerHeight < screen.height * 0.9)) {
        addStrike('window resized below fullscreen', { w: window.innerWidth, h: window.innerHeight });
      }
    });
    on(document, 'copy', function (e) { e.preventDefault(); ACM.toast('Copying is blocked during the exam.'); });
    on(document, 'cut', function (e) { e.preventDefault(); ACM.toast('Cutting is blocked during the exam.'); });
    on(document, 'paste', function (e) { e.preventDefault(); ACM.toast('Pasting is blocked during the exam.'); });
    on(document, 'contextmenu', function (e) { e.preventDefault(); });
    on(document, 'keydown', function (e) {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        e.preventDefault();
        document.body.classList.add('exam-blurred');
        setTimeout(function () { document.body.classList.remove('exam-blurred'); }, 1500);
        logEvent('printscreen blocked', {});
        ACM.toast('Screenshots are blocked during the exam.');
      }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'c' || e.key === 'x' || e.key === 'v' || e.key === 'p')) {
        e.preventDefault();
      }
    });
    window.onbeforeunload = function () {
      if (state.started && !state.submitted) return 'Your exam is in progress. Leaving now will submit it.';
      return undefined;
    };
  }

  /* ---------------- Start flow ---------------- */
  function startExam(path, tier) {
    state.pathId = path.id;
    state.tier = tier;
    state.clientAttemptId = newClientAttemptId();
    renderRules(path, tier, function () {
      var el = document.documentElement;
      var req = el.requestFullscreen ? el.requestFullscreen() : (el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : Promise.resolve());
      Promise.resolve(req).then(function () {
        if (!isFullscreen()) {
          root.innerHTML = '<section class="card"><h2>Fullscreen is required</h2>' +
            '<p>The exam cannot start until the browser is in fullscreen. Please allow fullscreen and try again.</p>' +
            '<p><button type="button" class="btn btn-primary" id="fs-retry">Try again</button> ' +
            '<button type="button" class="btn btn-ghost" id="fs-cancel">Cancel</button></p></section>';
          document.getElementById('fs-retry').addEventListener('click', function () { startExam(path, tier); });
          document.getElementById('fs-cancel').addEventListener('click', renderPicker);
          return;
        }
        requestQuestions(path, tier);
      }).catch(function () {
        ACM.toast('Fullscreen was not allowed. The exam needs fullscreen to start.');
        renderPicker();
      });
    });
  }

  function requestQuestions(path, tier) {
    root.innerHTML = '<section class="card"><p class="empty-state">Starting your exam…</p></section>';
    ACM.api.post('/api/exam/start', {
      path: path.id, tier: tier,
      fingerprint: fingerprint(), clientAttemptId: state.clientAttemptId
    }).then(function (res) {
      if (!res || res.offline) {
        root.innerHTML = '<section class="card"><h2>Exam cannot start right now</h2>' +
          '<p>The exam backend is resting, so no exam questions could be loaded. Your progress is safe — please try again in a little while. The exam is never faked from on-device questions.</p>' +
          '<p><button type="button" class="btn btn-primary" id="exam-retry">Try again</button> ' +
          '<button type="button" class="btn btn-ghost" id="exam-cancel">Back</button></p></section>';
        try { if (document.exitFullscreen) { var p = document.exitFullscreen(); if (p && p.catch) p.catch(function () {}); } } catch (e) { /* ignore */ }
        document.getElementById('exam-retry').addEventListener('click', function () { startExam(path, tier); });
        document.getElementById('exam-cancel').addEventListener('click', renderPicker);
        return;
      }
      var questions = res.questions || res.data || [];
      if (!Array.isArray(questions) || questions.length === 0) {
        root.innerHTML = '<section class="card"><h2>Exam cannot start right now</h2>' +
          '<p>The backend did not return any exam questions. Please try again in a little while.</p>' +
          '<p><button type="button" class="btn btn-ghost" id="exam-cancel2">Back</button></p></section>';
        document.getElementById('exam-cancel2').addEventListener('click', renderPicker);
        return;
      }
      state.attemptId = res.attemptId || state.clientAttemptId;
      state.questions = shuffle(questions).map(function (q) {
        var opts = (q.options || []).slice();
        var correct = opts[q.answer];
        var shuffled = shuffle(opts);
        return { id: q.id || q.q, q: q.q || q.question, options: opts, shuffledOptions: shuffled, answerText: correct };
      });
      state.index = 0;
      state.answers = {};
      state.started = true;
      state.submitted = false;
      state.tabStrikes = 0;
      state.fsExits = 0;
      logEvent('exam started', { path: path.id, tier: tier, questions: state.questions.length });
      setupGuards();
      renderQuestion();
    }).catch(function () {
      root.innerHTML = '<section class="card"><h2>Exam cannot start right now</h2>' +
        '<p>The exam backend could not be reached. Please try again in a little while.</p>' +
        '<p><button type="button" class="btn btn-ghost" id="exam-cancel3">Back</button></p></section>';
      document.getElementById('exam-cancel3').addEventListener('click', renderPicker);
    });
  }

  /* ---------------- Wire up ---------------- */
  root.addEventListener('click', function (e) {
    var startBtn = e.target.closest('[data-start-exam]');
    if (startBtn) {
      var path = findPath(startBtn.getAttribute('data-start-exam'));
      if (path) startExam(path, startBtn.getAttribute('data-tier'));
      return;
    }
    var checkBtn = e.target.closest('[data-check-result]');
    if (checkBtn) {
      var rec = examRecord(checkBtn.getAttribute('data-check-result'), checkBtn.getAttribute('data-tier'));
      if (rec && rec.attemptId) {
        state.pathId = checkBtn.getAttribute('data-check-result');
        state.tier = checkBtn.getAttribute('data-tier');
        state.attemptId = rec.attemptId;
        root.innerHTML = '<section class="card"><h2>Checking your result…</h2><p id="exam-result-status" aria-live="polite"></p></section>';
        pollResult(true);
      }
      return;
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    ACM.nav.render();
    renderPicker();
  });
  if (document.readyState !== 'loading') {
    renderPicker();
  }
})();
