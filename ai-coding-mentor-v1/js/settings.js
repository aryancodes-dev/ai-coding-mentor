(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function setText(el, msg) { if (el) el.textContent = msg || ''; }
  function masked(key) {
    if (!key) return 'Not set.';
    var tail = String(key).slice(-4);
    return 'Saved (ends …' + tail + ').';
  }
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

    /* ---------- Backend ---------- */
    var urlInput = $('backend-url');
    var backendStatus = $('backend-status');
    if (urlInput) urlInput.value = ACM.store.get('backend_url', '') || '';
    var bSave = $('backend-save');
    if (bSave) bSave.addEventListener('click', function () {
      var v = urlInput ? urlInput.value.trim() : '';
      ACM.store.set('backend_url', v);
      setText(backendStatus, v ? 'Backend URL saved.' : 'Backend URL cleared — the platform will keep working fully on this device.');
      ACM.toast('Backend URL saved.');
    });
    var bTest = $('backend-test');
    if (bTest) bTest.addEventListener('click', function () {
      setText(backendStatus, 'Testing connection…');
      ACM.api.get('/api/health').then(function (res) {
        if (res && res.ok) {
          setText(backendStatus, 'Connected — backend is alive' + (res.version ? ' (version ' + res.version + ')' : '') + '.');
        } else if (res && res.offline) {
          setText(backendStatus, 'Could not reach the backend. Check the URL and that the backend is running. Free Render services sleep after inactivity and take 30–60 seconds to wake — try again in a minute.');
        } else {
          setText(backendStatus, 'Backend answered but did not report healthy. Check the URL.');
        }
      });
    });

    /* ---------- Developer Only: AI keys ---------- */
    var groqInput = $('groq-key');
    var geminiInput = $('gemini-key');
    var keysStatus = $('keys-status');
    function refreshSaved() {
      var keys = ACM.ai.getKeys();
      setText($('groq-saved'), masked(keys.groq));
      setText($('gemini-saved'), masked(keys.gemini));
    }
    refreshSaved();
    function bindToggle(btnId, input) {
      var btn = $(btnId);
      if (!btn || !input) return;
      btn.addEventListener('click', function () {
        var show = input.type === 'password';
        input.type = show ? 'text' : 'password';
        btn.textContent = show ? 'Hide key' : 'Show key';
        btn.setAttribute('aria-pressed', show ? 'true' : 'false');
      });
    }
    bindToggle('groq-toggle', groqInput);
    bindToggle('gemini-toggle', geminiInput);
    var kSave = $('keys-save');
    if (kSave) kSave.addEventListener('click', function () {
      ACM.store.set('groq_key', groqInput ? groqInput.value.trim() : '');
      ACM.store.set('gemini_key', geminiInput ? geminiInput.value.trim() : '');
      if (groqInput) groqInput.value = '';
      if (geminiInput) geminiInput.value = '';
      refreshSaved();
      setText(keysStatus, 'Keys saved on this device only.');
      ACM.toast('AI keys saved.');
    });
    var kTest = $('keys-test');
    if (kTest) kTest.addEventListener('click', function () {
      var keys = ACM.ai.getKeys();
      if (!keys.groq && !keys.gemini) {
        setText(keysStatus, 'No AI key set. Add a free Groq or Gemini key above first.');
        return;
      }
      setText(keysStatus, 'Testing live AI…');
      ACM.ai.callAI([{ role: 'user', content: 'Reply with the single word OK.' }]).then(function (res) {
        if (res && res.text) {
          setText(keysStatus, 'Live AI works — answered via ' + res.source + ': ' + res.text.trim().slice(0, 80));
        } else {
          setText(keysStatus, 'The AI did not answer. Check the key is correct and that you are online.');
        }
      });
    });

    /* ---------- Appearance ---------- */
    var themeSelect = $('theme-select');
    if (themeSelect) {
      themeSelect.value = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
    }
    var tApply = $('theme-apply');
    if (tApply) tApply.addEventListener('click', function () {
      var want = themeSelect ? themeSelect.value : 'dark';
      var current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      if (want !== current) ACM.theme.toggle();
      ACM.toast('Theme set to ' + want + '.');
    });

    /* ---------- My data ---------- */
    var dataStatus = $('data-status');
    function collectData() {
      var out = {};
      try {
        for (var i = 0; i < window.localStorage.length; i++) {
          var k = window.localStorage.key(i);
          if (k && k.indexOf('acm_') === 0 && k !== 'acm_groq_key' && k !== 'acm_gemini_key') out[k] = window.localStorage.getItem(k);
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
      setText(dataStatus, 'Backup downloaded. API keys are not included in the export.');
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
            if (k.indexOf('acm_') === 0 && k !== 'acm_groq_key' && k !== 'acm_gemini_key') {
              try { window.localStorage.setItem(k, String(data[k])); count++; } catch (e) { /* skip */ }
            }
          });
          setText(dataStatus, 'Backup imported (' + count + ' items). Reloading…');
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
  });
})();
