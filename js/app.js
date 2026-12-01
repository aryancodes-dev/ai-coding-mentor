/* AI Coding Mentor — shared app shell (vanilla JS, no dependencies). */
(function () {
  'use strict';

  var PREFIX = 'acm_';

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

  function defaultProgress() {
    return {
      level: null,
      paths: {},
      projects: {},
      mocks: [],
      trainer: { attempted: 0, correct: 0 },
      streak: { last: null, count: 0 },
      certs: []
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
      return out;
    },
    save: function (p) { store.set('progress', p || defaultProgress()); return p; },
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
    }
  };

  var theme = {
    init: function () {
      var saved = store.get('theme', 'dark');
      var t = saved === 'light' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', t);
      return t;
    },
    toggle: function () {
      var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      var next = current === 'dark' ? 'light' : 'dark';
      document.documentElement.setAttribute('data-theme', next);
      store.set('theme', next);
      return next;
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

  var api = {
    base: function () {
      var b = store.get('backend_url', '');
      if (typeof b !== 'string') return '';
      return b.replace(/\/+$/, '');
    },
    get: function (path) {
      var base = api.base();
      if (!base) return Promise.resolve({ ok: false, offline: true });
      var headers = { 'Content-Type': 'application/json' };
      var token = store.get('token', '');
      if (token) headers.Authorization = 'Bearer ' + token;
      return fetch(base + path, { method: 'GET', headers: headers })
        .then(function (r) { return r.json().catch(function () { return { ok: false, offline: true }; }); })
        .catch(function () { return { ok: false, offline: true }; });
    },
    post: function (path, body) {
      var base = api.base();
      if (!base) return Promise.resolve({ ok: false, offline: true });
      var headers = { 'Content-Type': 'application/json' };
      var token = store.get('token', '');
      if (token) headers.Authorization = 'Bearer ' + token;
      return fetch(base + path, { method: 'POST', headers: headers, body: JSON.stringify(body || {}) })
        .then(function (r) { return r.json().catch(function () { return { ok: false, offline: true }; }); })
        .catch(function () { return { ok: false, offline: true }; });
    }
  };

  var ai = {
    getKeys: function () {
      return { groq: store.get('groq_key', '') || '', gemini: store.get('gemini_key', '') || '' };
    },
    callAI: function (messages) {
      var keys = ai.getKeys();
      if (!keys.groq && !keys.gemini) return Promise.resolve(null);
      var text = (messages || []).map(function (m) { return (m.role || 'user') + ': ' + (m.content || ''); }).join('\n');
      function tryGemini() {
        if (!keys.gemini) return Promise.resolve(null);
        return fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(keys.gemini), {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents: [{ parts: [{ text: text }] }] })
        })
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (!d) return null;
            var t = d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts && d.candidates[0].content.parts[0] && d.candidates[0].content.parts[0].text;
            return t ? { text: t, source: 'gemini' } : null;
          })
          .catch(function () { return null; });
      }
      if (!keys.groq) return tryGemini();
      return fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + keys.groq },
        body: JSON.stringify({ model: 'llama-3.1-8b-instant', messages: messages || [] })
      })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) {
          var t = d && d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content;
          if (t) return { text: t, source: 'groq' };
          return tryGemini();
        })
        .catch(function () { return tryGemini(); });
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
    { href: 'dashboard.html', label: 'Dashboard' },
    { href: 'community.html', label: 'Community' },
    { href: 'certificate.html', label: 'Certificate' },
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
          });
          navEl.addEventListener('click', function (e) {
            if (e.target && e.target.tagName === 'A') navEl.classList.remove('open');
          });
        }
        var themeBtn = header.querySelector('[data-acm-theme]');
        if (themeBtn) themeBtn.addEventListener('click', function () { theme.toggle(); });
        var logoutBtn = header.querySelector('[data-acm-logout]');
        if (logoutBtn) logoutBtn.addEventListener('click', function () { auth.logout(); });
      }
      if (footer) {
        var footLinks = PAGES.map(function (p) { return '<a href="' + p.href + '">' + esc(p.label) + '</a>'; }).join('');
        footer.innerHTML =
          '<footer class="site-footer"><div class="footer-inner">' +
          '<div><strong>AI Coding Mentor</strong><br><span>Learn to code with your AI mentor — level test, guided paths, real practice, mock tests.</span></div>' +
          '<nav aria-label="Footer navigation">' + footLinks + '</nav>' +
          '<div>Free plan available. Pro &#8377;149/month — coming later.</div>' +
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
    esc: esc
  };

  document.addEventListener('DOMContentLoaded', function () {
    theme.init();
    nav.render();
  });
})();
