/* AI Coding Mentor — Settings page logic (v2.4.1).
   User-facing sections only: Profile, Theme, Language, Notifications,
   Pro plan + Transactions, Learning data, Advanced, Help, About.
   There is NO backend-connection section and NO key section anywhere
   in this file or in settings.html — the platform's backend and AI
   key live on the server and are never shown, asked for or stored
   in the frontend. The export never includes any key. */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function setText(el, msg) { if (el) el.textContent = msg || ''; }
  function isEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }

  document.addEventListener('DOMContentLoaded', function () {
    /* ---------- Profile ---------- */
    var user = ACM.auth.currentUser();
    var nameInput = $('profile-name');
    var emailInput = $('profile-email');
    var statusEl = $('profile-status');
    var actionsEl = $('auth-actions');
    if (user && !user.guest) {
      if (nameInput) nameInput.value = user.name || '';
      if (emailInput) emailInput.value = user.email || '';
      setText(statusEl, 'Logged in as ' + user.name + (user.email ? ' (' + user.email + ')' : '') + '.');
      if (actionsEl) {
        actionsEl.innerHTML = '<button class="btn btn-ghost" type="button" id="profile-logout">Log out</button>';
        var lo = $('profile-logout');
        if (lo) lo.addEventListener('click', function () { ACM.auth.logout(); });
      }
    } else {
      if (nameInput) nameInput.value = '';
      if (emailInput) emailInput.value = '';
      setText(statusEl, 'You are using the platform as a guest. Your progress is saved on this device.');
      if (actionsEl) actionsEl.innerHTML = '<a class="btn btn-ghost" href="auth.html">Log in / Register</a>';
    }
    var saveBtn = $('profile-save');
    if (saveBtn) saveBtn.addEventListener('click', function () {
      var name = nameInput ? nameInput.value.trim() : '';
      var email = emailInput ? emailInput.value.trim() : '';
      if (!name) { ACM.toast('Please enter a display name.'); return; }
      if (email && !isEmail(email)) { ACM.toast('Please enter a valid email, or leave it empty.'); return; }
      var existing = ACM.store.get('user', null);
      var merged = { name: name, email: email };
      if (existing && typeof existing === 'object' && existing.id) merged.id = existing.id;
      ACM.store.set('user', merged);
      setText(statusEl, 'Profile saved on this device as ' + name + '.');
      ACM.toast('Profile saved.');
    });

    /* ---------- Theme ---------- */
    var themeSelect = $('theme-select');
    function syncThemeSelect() {
      if (!themeSelect) return;
      themeSelect.value = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }
    syncThemeSelect();
    /* The header Theme toggle (js/app.js) dispatches 'acm:theme' with
       detail { theme: 'dark' | 'light' } — keep this dropdown in sync
       when the theme changes anywhere else on the site. */
    document.addEventListener('acm:theme', function (e) {
      if (!themeSelect) return;
      var t = e && e.detail && e.detail.theme;
      if (t === 'light' || t === 'dark') themeSelect.value = t;
      else syncThemeSelect();
    });
    /* Re-sync whenever the settings page becomes visible again
       (tab switch, back navigation, bfcache restore). */
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) syncThemeSelect();
    });
    window.addEventListener('pageshow', syncThemeSelect);
    var tApply = $('theme-apply');
    if (tApply) tApply.addEventListener('click', function () {
      var want = themeSelect ? themeSelect.value : 'dark';
      var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      if (want !== current) ACM.theme.toggle();
      ACM.toast('Theme set to ' + want + '.');
    });

    /* ---------- Language ---------- */
    var langSelect = $('language-select');
    if (langSelect) langSelect.value = ACM.store.get('mentor_lang', 'en') || 'en';
    var lApply = $('language-apply');
    if (lApply) lApply.addEventListener('click', function () {
      ACM.store.set('mentor_lang', langSelect ? langSelect.value : 'en');
      ACM.toast('Mentor language saved.');
    });

    /* ---------- Notifications ---------- */
    var notifToggle = $('notifications-toggle');
    var notifStatus = $('notifications-status');
    if (notifToggle) {
      notifToggle.checked = !!ACM.store.get('notifications', false);
      notifToggle.addEventListener('change', function () {
        ACM.store.set('notifications', notifToggle.checked);
        setText(notifStatus, notifToggle.checked
          ? 'Daily practice reminders are on. Your browser may ask for permission the first time.'
          : 'Daily practice reminders are off.');
        ACM.toast(notifToggle.checked ? 'Reminders turned on.' : 'Reminders turned off.');
      });
    }

    /* ---------- Pro plan + Transactions ---------- */
    var proStatus = $('pro-status');
    var txList = $('transactions-list');
    var txEmpty = $('transactions-empty');
    var txIntro = $('transactions-intro');
    /* "Log in to see them" is shown only when logged out. When logged
       in, the empty state is just "No transactions yet". */
    if (user && !user.guest) {
      setText(txEmpty, 'No transactions yet');
      setText(txIntro, 'Your Pro payments, from the platform backend.');
    } else {
      setText(txEmpty, 'No transactions yet — or log in to see your Pro payments.');
      setText(txIntro, 'Your Pro payments, from the platform backend. Log in to see them.');
    }
    var pro = ACM.progress.get().pro || {};
    if (pro.active && pro.until) {
      setText(proStatus, 'Pro is active until ' + pro.until + '. No ads — Pro removes all ads.');
    } else {
      setText(proStatus, 'Pro — ₹89/month. No ads — Pro removes all ads. Everything else is free.');
    }
    function renderTransactions(items) {
      if (!txList) return;
      txList.innerHTML = '';
      if (!items || items.length === 0) {
        if (txEmpty) txEmpty.style.display = '';
        return;
      }
      if (txEmpty) txEmpty.style.display = 'none';
      items.forEach(function (tx) {
        var card = document.createElement('div');
        card.className = 'card';
        var amount = tx.amount != null ? ('₹' + tx.amount) : '—';
        var date = tx.date || tx.createdAt || '';
        var status = tx.status || tx.state || '—';
        card.innerHTML = '<p><strong>' + ACM.esc(amount) + '</strong> — ' + ACM.esc(String(status)) + '</p>' +
          '<p class="muted small">' + ACM.esc(String(tx.orderId || tx.id || '')) +
          (date ? ' · ' + ACM.esc(String(date).slice(0, 10)) : '') + '</p>';
        txList.appendChild(card);
      });
    }
    if (user && !user.guest) {
      renderTransactions(null);
      ACM.api.get('/api/pro/transactions').then(function (res) {
        var items = null;
        if (Array.isArray(res)) items = res;
        else if (res && Array.isArray(res.transactions)) items = res.transactions;
        else if (res && Array.isArray(res.data)) items = res.data;
        if (res && res.offline) {
          setText(proStatus, (pro.active ? 'Pro is active. ' : '') + 'Transactions could not be loaded right now — the backend is resting. Your Pro status on this device is unchanged.');
          renderTransactions([]);
          return;
        }
        renderTransactions(items || []);
      }).catch(function () {
        renderTransactions([]);
      });
    } else {
      renderTransactions([]);
    }

    /* ---------- Learning data ---------- */
    var dataStatus = $('data-status');
    function isKeyField(k) {
      return /key|token|secret|password|credential/i.test(k);
    }
    function collectData() {
      var out = {};
      try {
        for (var i = 0; i < window.localStorage.length; i++) {
          var k = window.localStorage.key(i);
          if (k && k.indexOf('acm_') === 0 && !isKeyField(k)) out[k] = window.localStorage.getItem(k);
        }
      } catch (e) { /* storage unavailable */ }
      return out;
    }
    var expBtn = $('data-export');
    if (expBtn) expBtn.addEventListener('click', function () {
      var data = collectData();
      var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = 'ai-coding-mentor-data.json';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
      setText(dataStatus, 'Backup downloaded. No key or secret is ever included in the export.');
    });
    var impInput = $('data-import');
    if (impInput) impInput.addEventListener('change', function () {
      var file = impInput.files && impInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var data = JSON.parse(String(reader.result || ''));
          if (!data || typeof data !== 'object') throw new Error('bad file');
          var count = 0;
          Object.keys(data).forEach(function (k) {
            if (k.indexOf('acm_') === 0 && !isKeyField(k)) {
              try { window.localStorage.setItem(k, String(data[k])); count++; } catch (e) { /* skip */ }
            }
          });
          setText(dataStatus, 'Backup imported (' + count + ' items). Any key fields in the file were ignored. Reloading…');
          setTimeout(function () { window.location.reload(); }, 800);
        } catch (e) {
          setText(dataStatus, 'That file is not a valid backup. Nothing was changed.');
        }
      };
      reader.readAsText(file);
      impInput.value = '';
    });
    var clearBtn = $('data-clear');
    if (clearBtn) clearBtn.addEventListener('click', function () {
      if (!window.confirm('Clear ALL data on this device? This deletes your profile, progress, notes and saved settings. This cannot be undone.')) return;
      var keys = [];
      try {
        for (var i = 0; i < window.localStorage.length; i++) {
          var k = window.localStorage.key(i);
          if (k && k.indexOf('acm_') === 0) keys.push(k);
        }
        keys.forEach(function (k) { window.localStorage.removeItem(k); });
      } catch (e) { /* storage unavailable */ }
      setText(dataStatus, 'All data cleared. Reloading…');
      setTimeout(function () { window.location.reload(); }, 800);
    });

    /* ---------- Advanced ---------- */
    var advStatus = $('advanced-status');
    function bindPref(id, storeKey, def) {
      var el = $(id);
      if (!el) return;
      el.checked = ACM.store.get(storeKey, def) !== false && ACM.store.get(storeKey, def) !== 'false';
      if (ACM.store.get(storeKey, null) === null) el.checked = !!def;
      el.addEventListener('change', function () {
        ACM.store.set(storeKey, el.checked);
        applyReduceMotion();
        setText(advStatus, 'Preference saved.');
      });
    }
    function applyReduceMotion() {
      var reduce = ACM.store.get('reduce_motion', false);
      var on = reduce === true || reduce === 'true';
      document.documentElement.setAttribute('data-reduce-motion', on ? 'true' : 'false');
      var t = $('reduce-motion-toggle');
      if (t) t.checked = on;
    }
    bindPref('confirm-submit-toggle', 'exam_confirm_submit', true);
    bindPref('exam-timer-toggle', 'exam_show_timer', true);
    var rm = $('reduce-motion-toggle');
    if (rm) {
      rm.checked = ACM.store.get('reduce_motion', false) === true;
      rm.addEventListener('change', function () {
        ACM.store.set('reduce_motion', rm.checked);
        applyReduceMotion();
        setText(advStatus, 'Preference saved.');
      });
    }
    applyReduceMotion();
  });
})();
