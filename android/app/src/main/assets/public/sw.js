/* AI Coding Mentor service worker (v2.4.2): cache-first for static assets, network-first for /api.
   v2.4.2: the cache name MUST change on every release. Before this, the
   name stayed 'acm-v2' since v2.0.0 and sw.js itself never changed, so
   the browser never installed a new worker and users kept the old
   CSS/JS forever even after uploading a new version. */
var CACHE = 'acm-v2.4.2';
var STATIC_ASSETS = [
  './', 'index.html', 'auth.html', 'help.html', 'offline.html',
  'level-test.html', 'paths.html', 'mentor.html', 'trainer.html',
  'playground.html', 'projects.html', 'mock.html', 'exam.html',
  'certificate.html', 'verify.html', 'pricing.html', 'dashboard.html',
  'settings.html', 'community.html',
  'terms.html', 'privacy.html', 'refund.html',
  'css/style.css', 'js/config.js', 'js/app.js', 'js/assistant.js',
  'js/mentor.js', 'js/trainer.js', 'js/mock.js', 'js/exam.js',
  'js/certificate.js', 'js/verify.js', 'js/pricing.js', 'js/settings.js',
  'data/paths-data.js', 'data/trainer-data.js', 'data/mock-data.js',
  'data/mentor-kb.js', 'data/certificate-design.js', 'data/level-data.js',
  'data/projects-data.js',
  'manifest.webmanifest', 'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/signature-aryan.png'
];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches.open(CACHE).then(function (cache) { return cache.addAll(STATIC_ASSETS); }).catch(function () {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.pathname.indexOf('/api/') !== -1) {
    // Network-first for API calls.
    event.respondWith(fetch(req).catch(function () {
      return new Response(JSON.stringify({ ok: false, offline: true }), { headers: { 'Content-Type': 'application/json' } });
    }));
    return;
  }
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
        return res;
      }).catch(function () {
        return caches.match(req).then(function (cached) { return cached || caches.match('offline.html'); });
      })
    );
    return;
  }
  // Cache-first for same-origin static assets.
  if (url.origin === self.location.origin) {
    event.respondWith(
      caches.match(req).then(function (cached) {
        if (cached) return cached;
        return fetch(req).then(function (res) {
          if (res && res.ok) {
            var copy = res.clone();
            caches.open(CACHE).then(function (cache) { cache.put(req, copy); });
          }
          return res;
        });
      })
    );
  }
});
