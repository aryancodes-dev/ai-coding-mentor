/* AI Coding Mentor — public certificate verification (v2.0.0).
   Reads ?id=... and calls GET /api/cert/verify/:id. Shows the real
   result honestly: a valid certificate (same design as the
   certificate page, from data/certificate-design.js), or "not found
   / cannot verify right now". A fake ID is NEVER shown as valid.
   No login is needed. */
(function () {
  'use strict';

  var form = document.getElementById('verify-form');
  var input = document.getElementById('verify-input');
  var statusEl = document.getElementById('verify-status');
  var resultEl = document.getElementById('verify-result');
  var D = (typeof ACM_CERT_DESIGN !== 'undefined') ? ACM_CERT_DESIGN : null;

  function setStatus(msg) { if (statusEl) statusEl.textContent = msg || ''; }

  function buildCertificateEl(cert) {
    var wrap = document.createElement('article');
    wrap.className = 'cert';
    wrap.setAttribute('aria-label', 'Verified Software Engineer Certificate for ' + cert.name);
    var courseLine = cert.path + ' \u2014 ' + cert.tier;
    wrap.innerHTML =
      '<div class="cert-frame">' +
      '<div class="cert-ribbon cert-ribbon-tl" aria-hidden="true"></div>' +
      '<div class="cert-ribbon cert-ribbon-tr" aria-hidden="true"></div>' +
      '<div class="cert-ribbon cert-ribbon-bl" aria-hidden="true"></div>' +
      '<div class="cert-ribbon cert-ribbon-br" aria-hidden="true"></div>' +
      '<div class="cert-watermark" aria-hidden="true">' + D.art.amWatermark + '</div>' +
      '<div class="cert-header">' +
      '<div class="cert-logo">' + D.art.amLogo + '</div>' +
      '<div class="cert-brand-divider" aria-hidden="true"></div>' +
      '<div class="cert-brand"><div class="cert-brand-line1">' + D.brand.line1 + '</div>' +
      '<div class="cert-brand-line2">' + D.brand.line2 + '</div>' +
      '<div class="cert-brand-tagline">' + D.brand.tagline + '</div></div>' +
      '</div>' +
      '<h2 class="cert-title"><span class="cert-title-part1">' + D.title.part1 + '</span> ' +
      '<span class="cert-title-part2">' + D.title.part2 + '</span></h2>' +
      '<div class="cert-star-divider" aria-hidden="true"><span class="cert-star-line"></span><span class="cert-stars">\u2605 \u2605 <span class="cert-star-big">\u2605</span> \u2605</span><span class="cert-star-line"></span></div>' +
      '<p class="cert-presented">' + D.texts.presentedTo + '</p>' +
      '<p class="cert-name">' + ACM.esc(cert.name) + '</p>' +
      '<p class="cert-completing">' + D.texts.completingPrefix + ' <span class="cert-course">' + ACM.esc(courseLine) + '</span></p>' +
      '<div class="cert-details">' +
      '<div class="cert-detail">' + D.icons.calendar + '<div><div class="cert-detail-label">' + D.texts.dateLabel + '</div><div class="cert-detail-value">' + ACM.esc(D.formatDate(cert.date)) + '</div></div></div>' +
      '<div class="cert-detail-sep" aria-hidden="true"></div>' +
      '<div class="cert-detail">' + D.icons.badge + '<div><div class="cert-detail-label">' + D.texts.idLabel + '</div><div class="cert-detail-value">' + ACM.esc(cert.id) + '</div></div></div>' +
      '<div class="cert-detail-sep" aria-hidden="true"></div>' +
      '<div class="cert-detail">' + D.icons.link + '<div><div class="cert-detail-label">' + D.texts.verifyLabel + '</div><div class="cert-detail-value cert-verify-url">' + ACM.esc(D.texts.verifyUrlPrinted) + '</div></div></div>' +
      '</div>' +
      '<div class="cert-footer">' +
      D.sigHtml('left') +
      D.sealHtml() +
      '<div class="cert-spacer" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="cert-motto-bottom"><div class="cert-motto-text">' + D.texts.motto + '</div></div>' +
      '</div>';
    return wrap;
  }

  function verify(id) {
    var clean = String(id || '').trim();
    if (!clean) {
      setStatus('Enter a certificate ID first — for example AICM-2026-0001.');
      return;
    }
    if (input) input.value = clean;
    setStatus('Checking ' + clean + '…');
    resultEl.innerHTML = '';
    ACM.api.get('/api/cert/verify/' + encodeURIComponent(clean)).then(function (res) {
      if (!res || res.offline) {
        setStatus('');
        resultEl.innerHTML = '<div class="card empty-state"><p><strong>Cannot verify right now.</strong></p>' +
          '<p>The verification service is resting, so this certificate ID cannot be checked at the moment. Please try again in a little while. Nothing has been confirmed either way.</p></div>';
        return;
      }
      var valid = res.valid === true;
      if (!valid) {
        setStatus('');
        resultEl.innerHTML = '<div class="card empty-state"><p><strong>Certificate not found.</strong></p>' +
          '<p>No valid certificate exists with the ID <code>' + ACM.esc(clean) + '</code>' +
          (res.reason ? ' — ' + ACM.esc(res.reason) : '') +
          '. Check the ID for typos (the format is AICM-YYYY-NNNN, for example AICM-2026-0001).</p></div>';
        return;
      }
      setStatus('This certificate is valid.');
      var cert = {
        name: res.name || 'Learner',
        path: res.path || '',
        tier: res.tier || '',
        date: res.date || '',
        id: clean
      };
      var head = document.createElement('div');
      head.className = 'card';
      head.innerHTML = '<h2>Valid certificate</h2>' +
        '<p><strong>Learner:</strong> ' + ACM.esc(cert.name) + '</p>' +
        '<p><strong>Path:</strong> ' + ACM.esc(cert.path) + ' — ' + ACM.esc(cert.tier) + '</p>' +
        '<p><strong>Date:</strong> ' + ACM.esc(D ? D.formatDate(cert.date) : cert.date) + '</p>' +
        '<p><strong>Certificate ID:</strong> ' + ACM.esc(cert.id) + '</p>';
      resultEl.appendChild(head);
      if (D) resultEl.appendChild(buildCertificateEl(cert));
    }).catch(function () {
      setStatus('');
      resultEl.innerHTML = '<div class="card empty-state"><p><strong>Cannot verify right now.</strong></p>' +
        '<p>The verification service could not be reached. Please try again in a little while.</p></div>';
    });
  }

  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      verify(input ? input.value : '');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    ACM.nav.render();
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    if (id) verify(id);
  });
  if (document.readyState !== 'loading') {
    var params = new URLSearchParams(window.location.search);
    var id = params.get('id');
    if (id) verify(id);
  }
})();
