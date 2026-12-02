/* AI Coding Mentor — shared app shell (v2.0.0, vanilla JS, no dependencies).
   Backend: ACM_CONFIG.BACKEND_URL (js/config.js) — the platform's own
   backend. No backend URL and no AI key is ever asked for, stored or
   shown anywhere in the frontend. AI is server-side: POST /api/ai
   (the platform's own key lives on the backend). If the backend is
   unreachable, the app keeps working on-device and says so honestly. */
(function () {
  'use strict';

  var PREFIX = 'acm_';
  var BACKEND_URL = (typeof ACM_CONFIG !== 'undefined' && ACM_CONFIG.BACKEND_URL)
    ? ACM_CONFIG.BACKEND_URL.replace(/\/+$/, '')
    : '';

  function readRaw(key) {
    try { return window.localStorage.getItem(PREFIX + key); } catch (e) { return null; }
  }
  function writeRaw(key, val) {
    try { window.localStorage.setItem(PREFIX + key, val); return true; } catch (e) { return false; }
  }

  var store = {
    get: function (key, fallback) {
      var raw = readRaw(key);
      if (raw === null || raw === undefined) return fallback;
      try { return JSON.parse(raw); } catch (e) { return raw; }
    },
    set: function (key, val) {
      if (typeof val === 'string') return writeRaw(key, val);
      return writeRaw(key, JSON.stringify(val));
    }
  };

  /* ---------- Practice levels -------------------------------------------
     Five levels, in order. A user's level-test result sets their starting
     level; harder levels unlock only after passing the easier one
     (a pass is 60% or more on that level's trainer round or mock test).
     Progress is stored on-device and synced to the backend when logged in. */
  var LEVELS = ['easy', 'intermediate', 'hard', 'pro', 'extraordinary'];
  var LEVEL_LABELS = {
    easy: 'Easy', intermediate: 'Intermediate', hard: 'Hard',
    pro: 'Pro', extraordinary: 'Extraordinary'
  };
  var LEVEL_TEST_MAP = { Beginner: 'easy', Intermediate: 'intermediate', Advanced: 'hard' };

  function defaultProgress() {
    return {
      level: null,           // level-test band: Beginner | Intermediate | Advanced
      startLevel: 'easy',    // practice level the user starts at
      levels: {},            // { lang: { unlocked: 'easy', passed: { easy: true } } }
      paths: {},
      projects: {},
      mocks: [],
      trainer: { attempted: 0, correct: 0 },
      streak: { last: null, count: 0 },
      certs: [],
      exams: {},             // { pathId: { basic: {...}, hard: {...} } } — see js/exam.js
      pro: { active: false, until: null }
    };
  }

  function todayStr() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function yesterdayStr() {
    var d = new Date();
    d.setDate(d.getDate() - 1);
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function touchStreak(p) {
    if (!p.streak) p.streak = { last: null, count: 0 };
    var today = todayStr();
    if (p.streak.last === today) return p;
    if (p.streak.last === yesterdayStr()) p.streak.count = (p.streak.count || 0) + 1;
    else p.streak.count = 1;
    p.streak.last = today;
    return p;
  }

  var progress = {
    get: function () {
      var p = store.get('progress', null);
      if (!p || typeof p !== 'object') return defaultProgress();
      var d = defaultProgress();
      var out = {};
      Object.keys(d).forEach(function (k) { out[k] = p[k] !== undefined ? p[k] : d[k]; });
      if (!out.trainer || typeof out.trainer !== 'object') out.trainer = { attempted: 0, correct: 0 };
      if (!out.streak || typeof out.streak !== 'object') out.streak = { last: null, count: 0 };
      if (!out.levels || typeof out.levels !== 'object') out.levels = {};
      if (!out.exams || typeof out.exams !== 'object') out.exams = {};
      if (!out.pro || typeof out.pro !== 'object') out.pro = { active: false, until: null };
      return out;
    },
    save: function (p) {
      store.set('progress', p || defaultProgress());
      // Best-effort sync to the backend when logged in; never blocks the UI.
      try {
        if (auth.currentUser && !auth.currentUser().guest) {
          api.post('/api/progress', { progress: p || defaultProgress() }).catch(function () {});
        }
      } catch (e) { /* offline is fine */ }
      return p;
    },
    markLessonDone: function (pathId, lessonId) {
      var p = progress.get();
      if (!p.paths[pathId]) p.paths[pathId] = { lessons: [] };
      if (!Array.isArray(p.paths[pathId].lessons)) p.paths[pathId].lessons = [];
      if (p.paths[pathId].lessons.indexOf(lessonId) === -1) p.paths[pathId].lessons.push(lessonId);
      touchStreak(p);
      progress.save(p);
      return p;
    },
    getStreak: function () {
      var p = progress.get();
      if (!p.streak || !p.streak.last) return 0;
      if (p.streak.last === todayStr() || p.streak.last === yesterdayStr()) return p.streak.count || 0;
      return 0;
    },
    recordMock: function (result) {
      var p = progress.get();
      if (!Array.isArray(p.mocks)) p.mocks = [];
      p.mocks.push({
        test: result && result.test ? result.test : 'Mock test',
        score: result && typeof result.score === 'number' ? result.score : 0,
        total: result && typeof result.total === 'number' ? result.total : 0,
        date: new Date().toISOString()
      });
      touchStreak(p);
      progress.save(p);
      return p;
    },
    markProjectDone: function (projectId) {
      var p = progress.get();
      if (!p.projects[projectId]) p.projects[projectId] = { steps: [], done: false };
      p.projects[projectId].done = true;
      touchStreak(p);
      progress.save(p);
      return p;
    },
    /* Level helpers */
    startLevel: function () {
      var p = progress.get();
      return p.startLevel || 'easy';
    },
    setStartLevel: function (band) {
      var p = progress.get();
      p.level = band;
      p.startLevel = LEVEL_TEST_MAP[band] || 'easy';
      progress.save(p);
      return p;
    },
    unlockedLevel: function (lang) {
      var p = progress.get();
      var entry = p.levels && p.levels[lang];
      if (entry && entry.unlocked && LEVELS.indexOf(entry.unlocked) !== -1) return entry.unlocked;
      return p.startLevel || 'easy';
    },
    isLevelUnlocked: function (lang, level) {
      return LEVELS.indexOf(level) <= LEVELS.indexOf(progress.unlockedLevel(lang));
    },
    passedLevel: function (lang, level) {
      var p = progress.get();
      var entry = p.levels && p.levels[lang];
      return !!(entry && entry.passed && entry.passed[level]);
    },
    recordLevelPass: function (lang, level) {
      var p = progress.get();
      if (!p.levels[lang]) p.levels[lang] = { unlocked: p.startLevel || 'easy', passed: {} };
      var entry = p.levels[lang];
      if (!entry.passed) entry.passed = {};
      entry.passed[level] = true;
      var idx = LEVELS.indexOf(level);
      var next = LEVELS[Math.min(idx + 1, LEVELS.length - 1)];
      if (idx + 1 < LEVELS.length) entry.unlocked = next;
      progress.save(p);
      return p;
    }
  };

  var theme = {
    /* Every theme apply/change dispatches 'acm:theme' so other UI
       (e.g. the Settings theme dropdown) can stay in sync. */
    apply: function (t) {
      var next = t === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('theme', next);
      try { document.dispatchEvent(new CustomEvent('acm:theme', { detail: { theme: next } })); } catch (e) { /* very old browsers: theme still applied */ }
      return next;
    },
    init: function () {
      var saved = store.get('theme', 'dark');
      return theme.apply(saved === 'light' ? 'light' : 'dark');
    },
    toggle: function () {
      var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      return theme.apply(current === 'dark' ? 'light' : 'dark');
    }
  };

  var auth = {
    currentUser: function () {
      var u = store.get('user', null);
      if (u && typeof u === 'object' && u.name) return u;
      return { name: 'Guest', guest: true };
    },
    logout: function () {
      try { window.localStorage.removeItem(PREFIX + 'user'); } catch (e) {}
      try { window.localStorage.removeItem(PREFIX + 'token'); } catch (e) {}
      window.location.href = 'index.html';
    }
  };

  /* ---------- Backend API (server-side AI, no user keys) ---------------- */
  var api = {
    base: function () { return BACKEND_URL; },
    get: function (path) {
      if (!BACKEND_URL) return Promise.resolve({ ok: false, offline: true });
      var headers = { 'Content-Type': 'application/json' };
      var token = store.get('token', '');
      if (token) headers.Authorization = 'Bearer ' + token;
      return fetch(BACKEND_URL + path, { method: 'GET', headers: headers })
        .then(function (r) { return r.json().catch(function () { return { ok: false, offline: true }; }); })
        .catch(function () { return { ok: false, offline: true }; });
    },
    post: function (path, body) {
      if (!BACKEND_URL) return Promise.resolve({ ok: false, offline: true });
      var headers = { 'Content-Type': 'application/json' };
      var token = store.get('token', '');
      if (token) headers.Authorization = 'Bearer ' + token;
      return fetch(BACKEND_URL + path, { method: 'POST', headers: headers, body: JSON.stringify(body || {}) })
        .then(function (r) { return r.json().catch(function () { return { ok: false, offline: true }; }); })
        .catch(function () { return { ok: false, offline: true }; });
    }
  };

  /* Server-side AI: the platform's own key lives on the backend.
     Guests may ask too (rate-limited server-side). Never invents a live
     answer: when the backend is unreachable it resolves { offline: true }
     and callers fall back to the offline knowledge base with a label.
     v2.1: callers may pass `history` (recent { role, content } turns) so
     the mentor remembers the conversation; it is sent to /api/ai as-is. */
  var ai = {
    ask: function (question, history) {
      if (!BACKEND_URL) return Promise.resolve({ offline: true });
      var headers = { 'Content-Type': 'application/json' };
      var token = store.get('token', '');
      if (token) headers.Authorization = 'Bearer ' + token;
      var body = { question: String(question || '') };
      if (Array.isArray(history) && history.length > 0) body.history = history;
      return fetch(BACKEND_URL + '/api/ai', {
        method: 'POST', headers: headers, body: JSON.stringify(body)
      })
        .then(function (r) { return r.json().catch(function () { return { offline: true }; }); })
        .then(function (d) {
          if (!d || d.offline) return { offline: true };
          if (d.answer) return { text: d.answer, source: d.source || 'live' };
          return { offline: true };
        })
        .catch(function () { return { offline: true }; });
    },
    /* Backwards-compatible name used by older page code: same server call.
       v2.1: the messages are also sent as conversation history. */
    callAI: function (messages) {
      var list = Array.isArray(messages) ? messages : [];
      var text = list.map(function (m) { return (m.content || ''); }).join('\n');
      return ai.ask(text, list.slice(-6)).then(function (res) {
        if (!res || res.offline || !res.text) return null;
        return { text: res.text, source: res.source || 'live' };
      });
    }
  };

  function esc(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function toast(msg) {
    var root = document.getElementById('toast-root');
    if (!root) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.textContent = String(msg);
    root.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 3500);
  }

  var PAGES = [
    { href: 'index.html', label: 'Home' },
    { href: 'level-test.html', label: 'Level Test' },
    { href: 'paths.html', label: 'Paths' },
    { href: 'mentor.html', label: 'AI Mentor' },
    { href: 'trainer.html', label: 'Trainer' },
    { href: 'playground.html', label: 'Playground' },
    { href: 'projects.html', label: 'Projects' },
    { href: 'mock.html', label: 'Mock Tests' },
    { href: 'exam.html', label: 'Exam' },
    { href: 'dashboard.html', label: 'Dashboard' },
    { href: 'community.html', label: 'Community' },
    { href: 'certificate.html', label: 'Certificate' },
    { href: 'pricing.html', label: 'Pro' },
    { href: 'help.html', label: 'Help' },
    { href: 'settings.html', label: 'Settings' }
  ];

  var nav = {
    render: function () {
      var header = document.getElementById('app-header');
      var footer = document.getElementById('app-footer');
      var current = (window.location.pathname.split('/').pop() || 'index.html').split('?')[0].split('#')[0] || 'index.html';
      var user = auth.currentUser();
      if (header) {
        var links = PAGES.map(function (p) {
          var cls = p.href === current ? ' class="active" aria-current="page"' : '';
          return '<a href="' + p.href + '"' + cls + '>' + esc(p.label) + '</a>';
        }).join('');
        var authArea;
        if (user.guest) {
          authArea = '<a class="btn btn-primary btn-sm" href="auth.html">Log in</a>';
        } else {
          authArea = '<span class="user-chip">' + esc(user.name) + '</span>' +
            '<button class="btn btn-ghost btn-sm" type="button" data-acm-logout>Log out</button>';
        }
        header.innerHTML =
          '<header class="site-header"><div class="header-inner">' +
          '<a class="logo" href="index.html"><span class="logo-mark" aria-hidden="true">&lt;/&gt;</span><span>AI Coding Mentor</span></a>' +
          '<button class="nav-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false">&#9776;</button>' +
          '<nav class="nav" aria-label="Main navigation">' + links + '</nav>' +
          '<div class="header-actions">' +
          '<button class="btn btn-ghost btn-sm" type="button" data-acm-theme>Theme</button>' +
          authArea +
          '</div></div></header>';
        var toggle = header.querySelector('.nav-toggle');
        var navEl = header.querySelector('.nav');
        if (toggle && navEl) {
          toggle.addEventListener('click', function () {
            var open = navEl.classList.toggle('open');
            toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            /* v2.4.1: hide the floating AI button while the menu is open —
               it used to cover the Log in button in the open menu. */
            document.body.classList.toggle('nav-open', open);
          });
          navEl.addEventListener('click', function (e) {
            if (e.target && e.target.tagName === 'A') {
              navEl.classList.remove('open');
              document.body.classList.remove('nav-open');
            }
          });
        }
        var themeBtn = header.querySelector('[data-acm-theme]');
        if (themeBtn) themeBtn.addEventListener('click', function () { theme.toggle(); });
        var logoutBtn = header.querySelector('[data-acm-logout]');
        if (logoutBtn) logoutBtn.addEventListener('click', function () { auth.logout(); });
      }
      /* v2.4.2: the home page Pro card is a payment card too — tapping
         ANYWHERE on it opens the pricing/payment page, just like the
         Pro card on pricing.html. Clicks on the link inside still work. */
      var homePro = document.getElementById('home-pro-card');
      if (homePro) {
        homePro.addEventListener('click', function (e) {
          var t = e.target;
          if (t && t.closest && t.closest('a, button')) return;
          window.location.href = 'pricing.html';
        });
        homePro.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); window.location.href = 'pricing.html'; }
        });
      }
      if (footer) {
        var footLinks = PAGES.map(function (p) { return '<a href="' + p.href + '">' + esc(p.label) + '</a>'; }).join('');
        footer.innerHTML =
          '<footer class="site-footer"><div class="footer-inner">' +
          '<div><strong>AI Coding Mentor</strong><br><span>Learn to code with your AI mentor — level test, guided paths, real practice, mock tests, proctored exams and certificates.</span></div>' +
          '<nav aria-label="Footer navigation">' + footLinks + '</nav>' +
          '<div>Everything is free. Pro &#8377;89/month removes all ads — see <a href="pricing.html">Pricing</a>.</div>' +
          '<div><a href="terms.html">Terms</a> &middot; <a href="privacy.html">Privacy</a> &middot; <a href="refund.html">Refund Policy</a><br>Contact: <a href="mailto:aryankumarshah05@gmail.com">aryankumarshah05@gmail.com</a></div>' +
          '</div></footer>';
      }
    }
  };

  window.ACM = {
    store: store,
    theme: theme,
    nav: nav,
    auth: auth,
    api: api,
    toast: toast,
    progress: progress,
    ai: ai,
    esc: esc,
    config: (typeof ACM_CONFIG !== 'undefined' ? ACM_CONFIG : { VERSION: '2.4.1' }),
    levels: LEVELS,
    levelLabels: LEVEL_LABELS,
    backendUrl: BACKEND_URL
  };

  document.addEventListener('DOMContentLoaded', function () {
    theme.init();
    nav.render();
    /* PWA: register the service worker so the site is genuinely
       installable (manifest + icons alone are not enough — Chrome needs
       a registered worker with a fetch handler, which sw.js has).
       Silent no-op on file:// or other non-service-worker contexts. */
    try {
      if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(function () { /* install stays unavailable; site still works */ });
      }
    } catch (e) { /* service workers unavailable */ }
    /* Floating AI assistant on every page (js/assistant.js). */
    if (typeof window.ACM_ASSISTANT !== 'undefined' && window.ACM_ASSISTANT.init) {
      window.ACM_ASSISTANT.init();
    }
    /* Ads (v2.4.1): free users see an ad after every 3rd lesson and
       a blocker wall when an ad blocker is on; Pro users see none.
       Loaded here so every page gets it without editing each HTML
       file. js/ads.js does the work; ads are optional — the site
       works fine if it fails to load. */
    try {
      var adsScript = document.createElement('script');
      adsScript.src = 'js/ads.js';
      adsScript.defer = true;
      document.head.appendChild(adsScript);
    } catch (e) { /* ads unavailable; site still works */ }
    /* Reveal-on-scroll: elements with .reveal fade in as they enter view. */
    try {
      var revealEls = document.querySelectorAll('.reveal');
      if ('IntersectionObserver' in window && revealEls.length) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) { en.target.classList.add('revealed'); io.unobserve(en.target); }
          });
        }, { threshold: 0.1 });
        revealEls.forEach(function (el) { io.observe(el); });
      } else {
        revealEls.forEach(function (el) { el.classList.add('revealed'); });
      }
    } catch (e) { /* animations are optional */ }
  });
})();
