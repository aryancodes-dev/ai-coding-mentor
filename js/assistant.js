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
   "Offline guide". It never invents a live answer.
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
      answer: 'Mock Tests (mock.html) are timed: 5 questions in 10 minutes, one test per level per path — 80 tests in total. Each test submits automatically at 0:00 and shows every answer with an explanation. Your results are saved and shown on your Dashboard. Passing a mock test (60% or more) unlocks the next level for that language.' },
    { keywords: ['exam', 'proctored', 'anti-cheat', 'certificate exam', 'take exam'],
      title: 'Exams',
      answer: 'Exams (exam.html) are desktop-only, proctored, free tests with 20 hard questions. You must be logged in, and you must finish the path lessons and the practice set first. The exam needs fullscreen, blocks copy/paste and right-click, and watches for tab switches (3 strikes auto-submits as a fail). Basic needs 18/20 (90%) or more, Hard needs 19/20 (95%) or more. Results are never instant: after you submit, the backend reviews your attempt and emails your result within 2 hours.' },
    { keywords: ['certificate', 'certificates', 'certified', 'get certificate'],
      title: 'Certificates',
      answer: 'Certificates (certificate.html) are earned, never bought: finish all 8 lessons of a path, complete its practice set, then pass the 20-question exam — Basic needs 18/20 (90%) or more, Hard needs 19/20 (95%) or more. After the backend review passes, your Software Engineer Certificate appears with a unique ID like AICM-2026-0001. Anyone can check it on the Verify page (verify.html?id=...).' },
    { keywords: ['verify', 'check certificate', 'is this certificate real', 'certificate id'],
      title: 'Verify a Certificate',
      answer: 'Open verify.html?id=AICM-2026-0001 (replace the ID with the one on the certificate). The page asks the backend whether the certificate is real and shows the learner name, path, tier and date — or says honestly that it was not found or cannot be verified right now.' },
    { keywords: ['pro', 'pricing', '89', 'pay', 'upgrade', 'premium', 'subscription'],
      title: 'Pro Plan',
      answer: 'Pro costs Rs. 89 per month (pricing.html). It removes all ads — free users see a short ad after every 3rd lesson. Everything else (lessons, trainer, mock tests, exams, certificates) is free for everyone. If payments are not set up yet, the page says so honestly — "Pro payments start soon" — and never takes a fake payment.' },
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
      answer: 'The Mock Tests page (mock.html) also has 20 interview questions with model answers — 10 HR/behavioural and 10 technical.' },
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

  // Offline scoring: whole words only, stopwords never score — the same
  // rules as js/mentor.js and backend/src/ai.js (see the note there).
  // The old substring scorer let the bare keyword "for" match inside
  // "before"/"format" and let "how" match the phrase "how fast", so a
  // getting-started question could come back as a for-loop answer.
  var STOPWORDS = {
    how: 1, what: 1, why: 1, when: 1, where: 1, who: 1, whom: 1, whose: 1, which: 1,
    'do': 1, does: 1, did: 1, is: 1, are: 1, am: 1, was: 1, were: 1, be: 1, been: 1, being: 1,
    can: 1, could: 1, should: 1, would: 1, will: 1, shall: 1, may: 1, might: 1, must: 1,
    i: 1, me: 1, my: 1, mine: 1, we: 1, us: 1, our: 1, you: 1, your: 1, yours: 1,
    he: 1, she: 1, it: 1, its: 1, they: 1, them: 1, their: 1, theirs: 1, this: 1, that: 1,
    the: 1, a: 1, an: 1, to: 1, in: 1, on: 1, of: 1, 'for': 1, and: 1, or: 1, with: 1, by: 1,
    about: 1, as: 1, at: 1, from: 1, into: 1, please: 1, explain: 1, tell: 1, show: 1,
    give: 1, know: 1, means: 1, mean: 1, define: 1, describe: 1, help: 1
  };

  // hasOwnProperty on purpose: a plain-object lookup would treat words
  // like "constructor" (a real KB keyword) as stopwords, because they
  // exist on Object.prototype.
  function isStopword(w) {
    return Object.prototype.hasOwnProperty.call(STOPWORDS, w);
  }

  var MIN_MATCH_SCORE = 4;

  function stem(w) {
    if (w.length > 3 && w.slice(-3) === 'ies') return w.slice(0, -3) + 'y';
    if (w.length > 3 && w.slice(-1) === 's' && w.slice(-2) !== 'ss' && w.slice(-3) !== 'ses') return w.slice(0, -1);
    return w;
  }

  function tokenize(text) {
    return String(text || '').toLowerCase().split(/[^a-z0-9]+/).filter(function (w) { return w.length > 0; });
  }

  // An exact multi-word phrase weighs most (+10), a shared content word
  // +4, and a shared word with the entry title +2 so the most specific
  // entry wins a tie. `qStems`/`qPadded` come from the question tokens.
  function scoreKeywords(keywords, qStems, qPadded) {
    var score = 0;
    var phrases = [];
    var words = [];
    (keywords || []).forEach(function (kw) {
      var kTokens = tokenize(kw);
      if (kTokens.length === 0) return;
      var phrase = kTokens.join(' ');
      if (phrases.indexOf(phrase) === -1) phrases.push(phrase);
      kTokens.forEach(function (w) {
        if (!isStopword(w)) {
          var s = stem(w);
          if (words.indexOf(s) === -1) words.push(s);
        }
      });
    });
    phrases.forEach(function (phrase) {
      if (phrase.indexOf(' ') !== -1 && qPadded.indexOf(' ' + phrase + ' ') !== -1) score += 10;
    });
    words.forEach(function (w) {
      if (qStems.indexOf(w) !== -1) score += 4;
    });
    return score;
  }

  function scoreTitle(title, qStems) {
    var score = 0;
    tokenize(title || '').forEach(function (w) {
      if (!isStopword(w) && qStems.indexOf(stem(w)) !== -1) score += 2;
    });
    return score;
  }

  function offlineAnswer(question) {
    var qTokens = tokenize(question);
    var qStems = qTokens.map(stem);
    var qPadded = ' ' + qTokens.join(' ') + ' ';
    var bestSite = null, bestSiteScore = 0;
    SITE_KNOWLEDGE.forEach(function (entry) {
      var sc = scoreKeywords(entry.keywords, qStems, qPadded) + scoreTitle(entry.title, qStems);
      if (sc > bestSiteScore) { bestSiteScore = sc; bestSite = entry; }
    });
    var kb = getKB();
    var bestKb = null, bestKbScore = 0;
    kb.forEach(function (entry) {
      var sc = scoreKeywords(entry.keywords || [], qStems, qPadded) + scoreTitle(entry.title, qStems);
      if (sc > bestKbScore) { bestKbScore = sc; bestKb = entry; }
    });
    if (bestSite && bestSiteScore >= bestKbScore && bestSiteScore >= MIN_MATCH_SCORE) {
      return { title: bestSite.title, answer: bestSite.answer };
    }
    if (bestKb && bestKbScore >= MIN_MATCH_SCORE) {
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
      // The badge follows the response's own source field: "Live AI"
      // only when the backend really answered live. A backend offline
      // answer arrives as { text, source: 'offline' } (not
      // { offline: true }), so checking only `!res.offline` used to
      // label offline answers as "Live AI" — the 1 Dec 2026 audit finding.
      if (res && !res.offline && res.text) {
        addMsg('assistant', esc(res.text).replace(/\n/g, '<br>'), res.source === 'live' ? 'Live AI' : 'Offline guide');
        return;
      }
      var off = offlineAnswer(q);
      if (off) {
        addMsg('assistant', '<strong>' + esc(off.title) + '</strong><br>' + esc(off.answer).replace(/\n/g, '<br>'), 'Offline guide');
      } else {
        addMsg('assistant', 'I do not have an answer for that yet. Try asking about the level test, learning paths, the trainer, mock tests, exams, certificates, Pro, or the playground — or ask the AI Mentor page for coding doubts.', 'Offline guide');
      }
    }).catch(function () {
      done();
      var off = offlineAnswer(q);
      if (off) {
        addMsg('assistant', '<strong>' + esc(off.title) + '</strong><br>' + esc(off.answer).replace(/\n/g, '<br>'), 'Offline guide');
      } else {
        addMsg('assistant', 'The live AI is resting right now and I do not have an offline answer for that. Please try again in a little while, or ask about the level test, paths, trainer, mock tests, exams or certificates.', 'Offline guide');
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
    /* v2.4.1: the floating AI button covers the last words of lines
       at the right edge while the user reads. Hide it while scrolling
       down; bring it back when scrolling up. */
    var lastY = window.scrollY || 0;
    var fabHidden = false;
    window.addEventListener('scroll', function () {
      var y = window.scrollY || 0;
      var fab = document.getElementById('assistant-fab');
      if (!fab) return;
      if (y > lastY + 8 && !fabHidden) {
        fabHidden = true;
        fab.classList.add('assistant-fab-hidden');
      } else if (y < lastY - 8 && fabHidden) {
        fabHidden = false;
        fab.classList.remove('assistant-fab-hidden');
      }
      lastY = y;
    }, { passive: true });
  }

  window.ACM_ASSISTANT = { init: init, open: open, close: close, ask: ask };
})();
