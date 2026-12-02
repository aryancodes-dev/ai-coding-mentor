/* AI Coding Mentor — Ads (v2.5.0).
   Free users see an ad after every 3rd lesson; Pro users see none.
   HOW TO CONNECT REAL ADS (Aryan): set the three ACM_ADS_* env vars
   on the backend in Render (ACM_ADS_PROVIDER=adsense,
   ACM_ADS_CLIENT=ca-pub-..., ACM_ADS_SLOT=1234567890) and the site
   picks them up by itself — no new upload needed. The built-in
   ADS_CONFIG below is only the fallback for when the backend has
   nothing configured (or cannot be reached): until then each slot
   shows an honest "Advertisement" placeholder — never a fake ad for
   a fake product. The publisher ID and slot ID are public values
   (they appear in page HTML on every AdSense site); no secret ever
   lives in this file.
   AD BLOCKERS: a free user with an ad blocker (browser extension or
   DNS-based blocking) sees a full-screen wall and cannot use the
   site until the blocker is off for this site. Pro users are never
   checked and never see the wall. The wall does NOT run on exam,
   certificate, verify or auth pages — the exam must never be
   interrupted, certificates must always be verifiable, and a Pro
   user with a blocker must still be able to log in. Honest limit:
   client-side detection stops casual blocking; a determined user
   can bypass any client-side check.
   PRO POPUP (v2.4.1): free users see a "Pay Rs 89 — Remove Ads"
   popup once, 8 seconds after the site opens, and once more 3
   seconds after the first ad they actually see (whichever comes
   first — at most once per 24 hours per device). Pro users never
   see it. It never runs on exam, certificate, verify, auth or
   pricing pages, and never while the blocker wall is showing. */
(function () {
  'use strict';

  /* ---- CONFIG: built-in fallback (used when the backend has no ad
     settings, or cannot be reached). Aryan: do NOT paste AdSense IDs
     here — set ACM_ADS_PROVIDER / ACM_ADS_CLIENT / ACM_ADS_SLOT in
     Render instead, and the backend serves them to this file. ---- */
  var ADS_CONFIG = {
    provider: null,   // null (placeholder) | 'adsense'
    client: '',       // AdSense publisher ID, e.g. 'ca-pub-XXXXXXXXXXXXXXXX'
    slot: '',         // AdSense ad slot ID, e.g. '1234567890'
    /* probeUrl: only used when provider is set. A URL that loads only
       when ads are NOT blocked. AdSense example:
       'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js' */
    probeUrl: ''
  };

  /* v2.5.0 — remote config: the backend's /api/ads-config wins over
     the built-in config above, so real ads can be switched on from
     Render with no new upload. The fetch has a 2.5-second deadline:
     a sleeping free backend must never hold the ad slots hostage.
     Until the config settles, no slot is filled — the page content
     is unaffected, the slots are just empty boxes for a moment. */
  var activeConfig = ADS_CONFIG;
  var configReady = false;
  var readyQueue = [];
  var REMOTE_TIMEOUT_MS = 2500;

  function whenReady(fn) {
    if (configReady) { try { fn(); } catch (e) { /* ignore */ } return; }
    readyQueue.push(fn);
  }

  function resolveConfig(cfg) {
    if (cfg && cfg.provider === 'adsense' && cfg.client && cfg.slot) {
      activeConfig = {
        provider: 'adsense',
        client: String(cfg.client),
        slot: String(cfg.slot),
        probeUrl: cfg.probeUrl || 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js'
      };
    }
    configReady = true;
    var queue = readyQueue;
    readyQueue = [];
    queue.forEach(function (fn) { try { fn(); } catch (e) { /* ignore */ } });
  }

  function loadRemoteConfig() {
    var done = false;
    function finish(cfg) { if (!done) { done = true; resolveConfig(cfg); } }
    setTimeout(function () { finish(null); }, REMOTE_TIMEOUT_MS);
    try {
      if (window.ACM && ACM.api && ACM.api.get) {
        ACM.api.get('/api/ads-config').then(function (res) {
          finish(res && res.ok ? res : null);
        }).catch(function () { finish(null); });
      } else {
        finish(null);
      }
    } catch (e) {
      finish(null);
    }
  }

  /* v2.5.0 — load the AdSense library once, only when real ads are
     configured. Without this script the <ins> tag below renders
     nothing: earlier versions created the tag but never loaded the
     library, so no real ad could ever have shown. */
  var adsenseScriptLoaded = false;
  function ensureAdsenseScript(client) {
    if (adsenseScriptLoaded) return;
    adsenseScriptLoaded = true;
    try {
      var s = document.createElement('script');
      s.async = true;
      s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + encodeURIComponent(client);
      s.setAttribute('crossorigin', 'anonymous');
      document.head.appendChild(s);
    } catch (e) { /* ad failed to load; the label stays */ }
  }

  /* Pages where the blocker wall never runs (see header). */
  var WALL_EXCLUDED = ['exam.html', 'certificate.html', 'verify.html', 'auth.html'];
  /* Pages where the Pro popup never runs: the wall list, plus
     pricing (the user is already looking at the pay box). */
  var POPUP_EXCLUDED = WALL_EXCLUDED.concat(['pricing.html']);
  var POPUP_DELAY_MS = 8000;       /* first popup: 8s after the site opens */
  var POPUP_AFTER_AD_MS = 3000;    /* 3s after the first ad the user sees */
  var POPUP_COOLDOWN_MS = 24 * 60 * 60 * 1000; /* at most once per 24h */

  function currentPage() {
    try {
      var p = window.location.pathname || '';
      return p.split('/').pop() || 'index.html';
    } catch (e) { return 'index.html'; }
  }

  function getProgress() {
    try {
      if (window.ACM && ACM.progress) return ACM.progress.get() || {};
    } catch (e) { /* fall through */ }
    try { return JSON.parse(localStorage.getItem('acm_progress') || '{}'); } catch (e) { return {}; }
  }

  function isPro() {
    var p = getProgress();
    var pro = (p && p.pro) || {};
    return !!(pro.active && pro.until);
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* Fill one ad slot. Pro users: the slot is removed entirely. */
  function fillSlot(el) {
    if (!el || el.getAttribute('data-ad-filled')) return;
    if (isPro()) { el.remove(); return; }
    el.setAttribute('data-ad-filled', '1');
    schedulePopupAfterAd(el);
    if (activeConfig.provider === 'adsense' && activeConfig.client && activeConfig.slot) {
      ensureAdsenseScript(activeConfig.client);
      el.innerHTML = '<span class="ad-label">Advertisement</span>' +
        '<ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(activeConfig.client) +
        '" data-ad-slot="' + esc(activeConfig.slot) +
        '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
      try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) { /* ad failed to load; label stays */ }
    } else {
      el.innerHTML = '<span class="ad-label">Advertisement</span>' +
        '<p class="muted small">Ad space — connect an ad account in js/ads.js to show real ads here.</p>';
    }
  }

  function fillAllSlots() {
    /* v2.5.0: never fill before the config settles — a slot filled
       with the placeholder cannot be re-filled with a real ad. */
    if (!configReady) return;
    var slots = document.querySelectorAll('[data-ad-slot]');
    for (var i = 0; i < slots.length; i++) fillSlot(slots[i]);
  }

  /* Ad-blocker detection: a bait element (catches extension blockers)
     plus a network probe (catches DNS blocking, only when configured).
     Always resolves; never hangs the page. */
  function detectBlocker(done) {
    var bait = document.createElement('div');
    bait.className = 'adsbox ad-banner pub_300x250 text-ad textAd ad-container';
    bait.setAttribute('aria-hidden', 'true');
    bait.style.cssText = 'position:absolute!important;left:-9999px!important;top:-9999px!important;width:300px!important;height:250px!important;';
    document.body.appendChild(bait);
    var finished = false;
    var baitBlocked = false;
    var probeBlocked = false;
    var probePending = !!activeConfig.probeUrl;

    function finish() {
      if (finished) return;
      finished = true;
      try { bait.remove(); } catch (e) { /* already gone */ }
      done(baitBlocked || probeBlocked);
    }

    /* Bait check after the page has had a moment to hide it. */
    setTimeout(function () {
      try {
        var cs = window.getComputedStyle ? window.getComputedStyle(bait) : null;
        baitBlocked = !document.body.contains(bait) ||
          bait.offsetHeight === 0 ||
          bait.offsetParent === null ||
          (cs && cs.display === 'none');
      } catch (e) { baitBlocked = false; }
      if (!probePending) finish();
    }, 500);

    /* Network probe: only when a provider URL is configured. */
    if (probePending) {
      var timedOut = false;
      var timer = setTimeout(function () { timedOut = true; probeBlocked = true; finish(); }, 3000);
      try {
        fetch(activeConfig.probeUrl, { mode: 'no-cors', cache: 'no-store' }).then(function () {
          if (!timedOut) { clearTimeout(timer); probeBlocked = false; }
        }).catch(function () {
          if (!timedOut) { clearTimeout(timer); probeBlocked = true; }
        }).then(function () {
          /* Wait for the bait check too; finish() is idempotent. */
          setTimeout(finish, 600);
        });
      } catch (e) {
        clearTimeout(timer);
        probeBlocked = true;
        setTimeout(finish, 600);
      }
    }

    /* Hard fallback: never leave the check hanging. */
    setTimeout(finish, 4000);
  }

  /* ---- Blocker wall ---- */
  var wallEl = null;
  var wallTimer = null;

  function hideWall() {
    if (wallTimer) { clearInterval(wallTimer); wallTimer = null; }
    if (wallEl) { wallEl.remove(); wallEl = null; }
  }

  function showWall() {
    if (wallEl || isPro()) return;
    wallEl = document.createElement('div');
    wallEl.id = 'adblock-wall';
    wallEl.setAttribute('role', 'alertdialog');
    wallEl.setAttribute('aria-label', 'Ad blocker detected');
    wallEl.innerHTML = '<div class="adblock-card card"><h2>Ad blocker detected</h2>' +
      '<p>AI Coding Mentor is free because of ads. Please turn off your ad blocker (or ad-blocking DNS) for this site to continue learning.</p>' +
      '<p><button type="button" class="btn btn-primary" id="adblock-recheck">I turned it off — check again</button></p>' +
      '<p class="muted small">Or go <a href="pricing.html">Pro — ₹89/month</a>: no ads, no blocker check.</p></div>';
    document.body.appendChild(wallEl);
    document.getElementById('adblock-recheck').addEventListener('click', function () {
      hideWall();
      setTimeout(runCheck, 300);
    });
    /* If the user becomes Pro (pays, or logs in as Pro), the wall goes away. */
    wallTimer = setInterval(function () {
      if (isPro()) hideWall();
    }, 5000);
  }

  function runCheck() {
    if (isPro()) { fillAllSlots(); return; }
    detectBlocker(function (blocked) {
      if (blocked && !isPro()) showWall();
      else fillAllSlots();
    });
  }

  /* ---- Pro upsell popup ---- */
  var popupEl = null;
  var adPopupTimer = null;

  function popupShownThisSession() {
    try { return sessionStorage.getItem('acm_pro_popup_session') === '1'; } catch (e) { return false; }
  }
  function markPopupShown() {
    try { sessionStorage.setItem('acm_pro_popup_session', '1'); } catch (e) { /* ignore */ }
    try { localStorage.setItem('acm_pro_popup_last', String(Date.now())); } catch (e) { /* ignore */ }
  }
  function popupShownRecently() {
    try {
      var last = parseInt(localStorage.getItem('acm_pro_popup_last') || '0', 10);
      return !!last && (Date.now() - last) < POPUP_COOLDOWN_MS;
    } catch (e) { return false; }
  }
  function canShowPopup() {
    if (isPro()) return false;
    if (POPUP_EXCLUDED.indexOf(currentPage()) !== -1) return false;
    if (wallEl) return false;
    if (popupEl) return false;
    if (popupShownThisSession()) return false;
    if (popupShownRecently()) return false;
    return true;
  }
  function dismissPopup() {
    markPopupShown();
    if (popupEl) { popupEl.remove(); popupEl = null; }
  }
  function showProPopup() {
    if (!canShowPopup()) return;
    markPopupShown();
    popupEl = document.createElement('div');
    popupEl.id = 'pro-popup';
    popupEl.setAttribute('role', 'dialog');
    popupEl.setAttribute('aria-label', 'Go Pro to remove ads');
    popupEl.innerHTML = '<div class="pro-popup-card card"><button type="button" class="pro-popup-close" aria-label="Close">&times;</button>' +
      '<h2>Remove all ads</h2>' +
      '<p>Free learning shows a short ad after every 3rd lesson. Go <strong>Pro — ₹89/month</strong> and learn with zero ads, anywhere.</p>' +
      '<p><a class="btn btn-primary" href="pricing.html">Pay ₹89 — Remove Ads</a></p>' +
      '<p><button type="button" class="btn btn-ghost pro-popup-later">Maybe later</button></p></div>';
    document.body.appendChild(popupEl);
    popupEl.querySelector('.pro-popup-close').addEventListener('click', dismissPopup);
    popupEl.querySelector('.pro-popup-later').addEventListener('click', dismissPopup);
    popupEl.addEventListener('click', function (e) { if (e.target === popupEl) dismissPopup(); });
  }
  function maybeShowPopup() {
    if (!canShowPopup()) return;
    if (document.hidden) {
      document.addEventListener('visibilitychange', function onVis() {
        if (!document.hidden) { document.removeEventListener('visibilitychange', onVis); maybeShowPopup(); }
      });
      return;
    }
    showProPopup();
  }
  /* After the first ad the user actually SEES on screen, offer Pro
     3 seconds later — that is when the value is clearest. Only once;
     showing it after every ad would drive users away. */
  function schedulePopupAfterAd(el) {
    if (!el || adPopupTimer || popupShownThisSession() || popupShownRecently()) return;
    try {
      var io = new IntersectionObserver(function (entries) {
        for (var i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            io.disconnect();
            adPopupTimer = setTimeout(maybeShowPopup, POPUP_AFTER_AD_MS);
            return;
          }
        }
      }, { threshold: 0.2 });
      io.observe(el);
    } catch (e) { /* observer unavailable; the 8-second popup still runs */ }
  }

  function init() {
    /* v2.5.0: fetch the remote ad config first (2.5s deadline), then
       fill the slots with whichever config won. The popup timer and
       the lesson-slot observer run as before; the blocker wall waits
       for the config too, so its probe URL is the real one. */
    loadRemoteConfig();
    whenReady(fillAllSlots);
    /* Lesson slots are rendered dynamically (paths.js), so watch for
       new slots and fill them as they appear. */
    try {
      var obs = new MutationObserver(function () { fillAllSlots(); });
      if (document.body) obs.observe(document.body, { childList: true, subtree: true });
    } catch (e) { /* observer unavailable; slots are filled on load */ }
    /* Pro popup: 8 seconds after the site opens (free users only). */
    if (POPUP_EXCLUDED.indexOf(currentPage()) === -1) {
      setTimeout(maybeShowPopup, POPUP_DELAY_MS);
    }
    if (WALL_EXCLUDED.indexOf(currentPage()) !== -1) return;
    whenReady(function () { setTimeout(runCheck, 600); });
  }

  if (typeof window.ACM === 'undefined') window.ACM = {};
  window.ACM.ads = { isPro: isPro, fillSlots: fillAllSlots, check: runCheck, showPopup: maybeShowPopup };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
