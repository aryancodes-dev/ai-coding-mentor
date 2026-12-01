/* AI Coding Mentor — Floating AI Assistant (v2.0.0).
   A small round button at bottom-right on EVERY page. Tap it to open a
   FULLSCREEN chat (phone and desktop, with a close button). It is the
   site's own individual AI: it knows the whole site (built-in site
   knowledge below + the curated offline KB in data/mentor-kb.js) and
   answers anything about the website — finds lessons, explains features,
   helps the user find anything, answers doubts.
   Live answers come from POST /api/ai (the platform's own server key —
   the user never provides a key). If the backend is unreachable or
   returns offline, it answers from the offline KB with the clear label
   "Offline answer — live AI is resting". It never invents a live answer.
   Loaded on every page via js/app.js (window.ACM_ASSISTANT.init). */
(function () {
  'use strict';

  var SITE_KNOWLEDGE = [
    { keywords: ['level test', 'placement', 'my level', 'starting level', 'beginner', 'what level am i'],
      title: 'Level Test',
      answer: 'Take the Level Test (level-test.html): 15 questions covering Python, C, Java, JavaScript and logic. Your score places you at Beginner (0-6), Intermediate (7-11) or Advanced (12-15), and that sets your starting practice level: Easy, Intermediate or Hard. You can retake it any time.' },
    { keywords: ['path', 'paths', 'learn python', 'learn c', 'learn java', 'learn javascript', 'learn sql', 'learn c++', 'course', 'lesson'],
      title: 'Learning Paths',
      answer: 'There are 8 learning paths, each with 8 lessons: Python, C, C++, Java, JavaScript, Data Structures and Algorithms (DSA), SQL, and Web Development. Open Paths (paths.html), pick a path, and work through its lessons in order. Each lesson teaches one idea, shows a real working example, and ends with a quick check question. Your progress is saved on this device.' },
    { keywords: ['trainer', 'predict the output', 'practice', 'practice questions'],
      title: 'Predict the Output Trainer',
      answer: 'The Trainer (trainer.html) shows real code and asks you to predict what it prints. There are 15 questions per language per level — Easy, Intermediate, Hard, Pro and Extraordinary — for Python, C, C++, Java, JavaScript, DSA and SQL. Every answer was verified by actually running the code. Harder levels unlock after you pass the easier one (60% or more).' },
    { keywords: ['mock test', 'mock', 'test myself', 'timed test'],
      title: 'Mock Tests',
      answer: 'Mock Tests (mock.html) are timed: 5 questions in 10 minutes, one test per level per path — 40 tests in total. Each test submits automatically at 0:00 and shows every answer with an explanation. Your results are saved and shown on your Dashboard. Passing a mock test (60% or more) unlocks the next level for that language.' },
    { keywords: ['exam', 'proctored', 'anti-cheat', 'certificate exam', 'take exam'],
      title: 'Exams',
      answer: 'Exams (exam.html) are desktop-only, proctored tests. You must be logged in, and you must finish the path lessons and the practice set first. The exam needs fullscreen, blocks copy/paste and right-click, and watches for tab switches (3 strikes auto-submits as a fail). Basic needs 90% or more, Hard needs 95% or more. Results are never instant: after you submit, the backend reviews your attempt and emails your result within 2 hours.' },
    { keywords: ['certificate', 'certificates', 'certified', 'get certificate'],
      title: 'Certificates',
      answer: 'Certificates (certificate.html) are earned, never bought: finish all 8 lessons of a path, complete its practice set, then pass the exam — Basic needs 90% or more, Hard needs 95% or more. After the backend review passes, your Software Engineer Certificate appears with a unique ID like AICM-2026-0001. Anyone can check it on the Verify page (verify.html?id=...).' },
    { keywords: ['verify', 'check certificate', 'is this certificate real', 'certificate id'],
      title: 'Verify a Certificate',
      answer: 'Open verify.html?id=AICM-2026-0001 (replace the ID with the one on the certificate). The page asks the backend whether the certificate is real and shows the learner name, path, tier and date — or says honestly that it was not found or cannot be verified right now.' },
    { keywords: ['pro', 'pricing', '149', 'pay', 'upgrade', 'premium', 'subscription'],
      title: 'Pro Plan',
      answer: 'Pro costs Rs. 149 per month (pricing.html). It includes unlimited live AI, all exams, verified certificates and priority answers. If payments are not set up yet, the page says so honestly — "Pro payments start soon" — and never takes a fake payment.' },
    { keywords: ['playground', 'run code', 'write code', 'try code'],
      title: 'Playground',
      answer: 'The Playground (playground.html) lets you write and run code in the browser and see the output straight away. Use it to try the examples from any lesson, or to test your own ideas.' },
    { keywords: ['project', 'portfolio', 'build a project'],
      title: 'Projects',
      answer: 'The Project Builder (projects.html) walks you through real guided projects step by step — plan it, build it with HTML, CSS and JavaScript, add forms and localStorage, debug it, and publish it live. Finished projects become portfolio pieces.' },
    { keywords: ['mentor', 'doubt', 'ask a question', 'help me understand'],
      title: 'AI Mentor',
      answer: 'The AI Mentor (mentor.html) answers coding doubts in English or Hinglish, step by step with a small example. It answers live from the platform\'s own AI when available, and from a curated offline knowledge base when the live AI is resting — and it always says which one it used. You never need to provide any key.' },
    { keywords: ['dashboard', 'my progress', 'streak', 'how am i doing'],
      title: 'Dashboard',
      answer: 'Your Dashboard (dashboard.html) shows your level, streak, lessons done per path, mock test results and certificates earned. Everything is saved on this device and synced to the backend when you are logged in.' },
    { keywords: ['settings', 'theme', 'dark mode', 'light mode', 'language', 'notifications'],
      title: 'Settings',
      answer: 'Settings (settings.html) has your profile, theme (dark or light), language, notifications, your Pro plan and transactions, learning-data export/import/clear, and an Advanced section (exam preferences, reduce motion). There are no backend or key settings — the platform handles those itself.' },
    { keywords: ['login', 'log in', 'sign in', 'register', 'sign up', 'account', 'otp'],
      title: 'Log in / Register',
      answer: 'Log in or register on auth.html with email and password, or with a Gmail OTP. You can also keep learning as a guest — your progress is saved on this device. Exams need a login; everything else works as a guest.' },
    { keywords: ['interview', 'hr', 'job', 'interview questions'],
      title: 'Interviews',
      answer: 'The Mock Tests page (mock.html) also has 20 interview questions with model answers — 10 HR/behavioural and 10 technical. The AI Interviewer is a Pro feature.' },
    { keywords: ['community', 'leaderboard', 'other learners', 'tips'],
      title: 'Community',
      answer: 'The Community page (community.html) has practical coding tips and a leaderboard. The leaderboard comes from the backend; if the backend is resting it says so honestly instead of showing made-up names.' },
    { keywords: ['help', 'how to use', 'how does this work', 'getting started', 'start here'],
      title: 'How to use the platform',
      answer: 'Start here: 1) Take the Level Test to find your starting level. 2) Pick a learning path and finish its lessons. 3) Practise in the Trainer and Playground. 4) Take mock tests to unlock harder levels. 5) When a path is done, take its exam (desktop, logged in) to earn your Software Engineer Certificate. The Help page (help.html) has the same steps with a full FAQ.' },
    { keywords: ['offline', 'no internet', 'pwa', 'install', 'app'],
      title: 'Offline and the app',
      answer: 'The platform is a PWA: you can install it on your phone or desktop from the browser menu, and lessons keep working offline. The AI mentor and exams need an internet connection; everything else works on-device.' },
    { keywords: ['who made', 'founder', 'aryan', 'about'],
      title: 'About',
      answer: 'AI Coding Mentor was built by Aryan Kumar Shah, a BCA student and aspiring software developer. The platform teaches Python, C, C++, Java, JavaScript, DSA, SQL and Web Development with a level test, guided paths, real practice, mock tests, proctored exams and verified certificates.' }
  ];

  var kbLoaded = false;
  var kbLoading = false;

  function getKB() {
    try {
      if (typeof ACM_DATA_MENTOR_KB !== 'undefined' && Array.isArray(ACM_DATA_MENTOR_KB)) return ACM_DATA_MENTOR_KB;
    } catch (e) { /* not loaded */ }
    return [];
  }

  function ensureKB() {
    if (kbLoaded || kbLoading) return;
    if (getKB().length > 0) { kbLoaded = true; return; }
    kbLoading = true;
    var s = document.createElement('script');
    s.src = 'data/mentor-kb.js';
    s.onload = function () { kbLoaded = true; kbLoading = false; };
    s.onerror = function () { kbLoading = false; };
    document.head.appendChild(s);
  }

  function scoreText(text, keywords) {
    var t = String(text).toLowerCase();
    var score = 0;
    keywords.forEach(function (kw) {
      if (t.indexOf(kw) !== -1) score += kw.indexOf(' ') !== -1 ? 3 : 2;
    });
    return score;
  }

  function offlineAnswer(question) {
    var bestSite = null, bestSiteScore = 0;
    SITE_KNOWLEDGE.forEach(function (entry) {
      var sc = scoreText(question, entry.keywords);
      if (sc > bestSiteScore) { bestSiteScore = sc; bestSite = entry; }
    });
    var kb = getKB();
    var bestKb = null, bestKbScore = 0;
    kb.forEach(function (entry) {
      var sc = scoreText(question, entry.keywords || []);
      var titleWords = String(entry.title || '').toLowerCase().split(/[^a-z]+/);
      String(question).toLowerCase().split(/[^a-z]+/).forEach(function (w) {
        if (w.length > 2 && titleWords.indexOf(w) !== -1) sc += 1;
      });
      if (sc > bestKbScore) { bestKbScore = sc; bestKb = entry; }
    });
    if (bestSite && bestSiteScore >= bestKbScore && bestSiteScore > 0) {
      return { title: bestSite.title, answer: bestSite.answer };
    }
    if (bestKb && bestKbScore > 0) {
      var text = bestKb.en || bestKb.hi || '';
      return { title: bestKb.title, answer: text };
    }
    return null;
  }

  var overlay = null, listEl = null, inputEl = null, busy = false;

  function esc(s) {
    if (window.ACM && ACM.esc) return ACM.esc(String(s));
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function addMsg(role, html, badge) {
    var wrap = document.createElement('div');
    wrap.className = 'assistant-msg assistant-' + role;
    var head = '<strong>' + (role === 'user' ? 'You' : 'Assistant') + '</strong>';
    if (badge) head += ' <span class="badge">' + esc(badge) + '</span>';
    wrap.innerHTML = head + '<p>' + html + '</p>';
    listEl.appendChild(wrap);
    listEl.scrollTop = listEl.scrollHeight;
  }

  function addSuggestions() {
    var wrap = document.createElement('div');
    wrap.className = 'assistant-suggestions';
    ['How do I start learning?', 'How do I earn a certificate?', 'What does Pro include?', 'How do exams work?'].forEach(function (q) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'btn btn-ghost btn-sm';
      b.textContent = q;
      b.addEventListener('click', function () { ask(q); });
      wrap.appendChild(b);
    });
    listEl.appendChild(wrap);
    listEl.scrollTop = listEl.scrollHeight;
  }

  function ask(question) {
    var q = String(question || '').trim();
    if (!q || busy) return;
    busy = true;
    addMsg('user', esc(q), null);
    var thinking = document.createElement('p');
    thinking.className = 'empty-state';
    thinking.textContent = 'Assistant is thinking...';
    listEl.appendChild(thinking);
    listEl.scrollTop = listEl.scrollHeight;

    function done() {
      if (thinking.parentNode) thinking.parentNode.removeChild(thinking);
      busy = false;
      if (inputEl) inputEl.focus();
    }

    var aiPromise = (window.ACM && ACM.ai && ACM.ai.ask)
      ? ACM.ai.ask(q)
      : Promise.resolve({ offline: true });
    aiPromise.then(function (res) {
      done();
      if (res && !res.offline && res.text) {
        addMsg('assistant', esc(res.text).replace(/\n/g, '<br>'), 'Live AI');
        return;
      }
      var off = offlineAnswer(q);
      if (off) {
        addMsg('assistant', '<strong>' + esc(off.title) + '</strong><br>' + esc(off.answer).replace(/\n/g, '<br>'), 'Offline answer — live AI is resting');
      } else {
        addMsg('assistant', 'I do not have an answer for that yet. Try asking about the level test, learning paths, the trainer, mock tests, exams, certificates, Pro, or the playground — or ask the AI Mentor page for coding doubts.', 'Offline answer — live AI is resting');
      }
    }).catch(function () {
      done();
      var off = offlineAnswer(q);
      if (off) {
        addMsg('assistant', '<strong>' + esc(off.title) + '</strong><br>' + esc(off.answer).replace(/\n/g, '<br>'), 'Offline answer — live AI is resting');
      } else {
        addMsg('assistant', 'The live AI is resting right now and I do not have an offline answer for that. Please try again in a little while, or ask about the level test, paths, trainer, mock tests, exams or certificates.', 'Offline answer — live AI is resting');
      }
    });
  }

  function open() {
    if (!overlay) build();
    overlay.hidden = false;
    document.body.classList.add('assistant-open');
    ensureKB();
    if (listEl && listEl.children.length === 0) {
      addMsg('assistant', 'Hi! I am the AI Coding Mentor assistant. Ask me anything about this website — I can find lessons, explain features, and help you find anything. Try one of these:', 'Offline knowledge ready');
      addSuggestions();
    }
    if (inputEl) inputEl.focus();
  }

  function close() {
    if (overlay) overlay.hidden = true;
    document.body.classList.remove('assistant-open');
    var btn = document.getElementById('assistant-fab');
    if (btn) btn.focus();
  }

  function build() {
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.id = 'assistant-fab';
    fab.className = 'assistant-fab';
    fab.setAttribute('aria-label', 'Open the AI assistant');
    fab.innerHTML = '<span aria-hidden="true">AI</span>';
    fab.addEventListener('click', open);
    document.body.appendChild(fab);

    overlay = document.createElement('div');
    overlay.id = 'assistant-overlay';
    overlay.className = 'assistant-overlay';
    overlay.hidden = true;
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-label', 'AI Coding Mentor assistant');
    overlay.innerHTML =
      '<div class="assistant-panel">' +
      '<div class="assistant-header">' +
      '<strong>AI Assistant</strong><span class="muted small"> — asks the platform\'s own AI; answers offline when it is resting</span>' +
      '<button type="button" class="btn btn-ghost btn-sm" id="assistant-close" aria-label="Close assistant">Close ✕</button>' +
      '</div>' +
      '<div class="assistant-list" id="assistant-list" role="log" aria-live="polite" aria-label="Assistant chat"></div>' +
      '<form class="assistant-form" id="assistant-form">' +
      '<label for="assistant-input" class="small muted">Ask about the website</label>' +
      '<input class="input" type="text" id="assistant-input" autocomplete="off" placeholder="Ask anything about this website…" required>' +
      '<button type="submit" class="btn btn-primary">Send</button>' +
      '</form>' +
      '</div>';
    document.body.appendChild(overlay);
    listEl = overlay.querySelector('#assistant-list');
    inputEl = overlay.querySelector('#assistant-input');
    overlay.querySelector('#assistant-close').addEventListener('click', close);
    overlay.querySelector('#assistant-form').addEventListener('submit', function (e) {
      e.preventDefault();
      var v = inputEl.value.trim();
      if (!v) return;
      inputEl.value = '';
      ask(v);
    });
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay && !overlay.hidden) close();
    });
  }

  function init() {
    if (document.getElementById('assistant-fab')) return;
    build();
  }

  window.ACM_ASSISTANT = { init: init, open: open, close: close, ask: ask };
})();
