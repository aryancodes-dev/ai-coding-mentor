/* js/certificate.js — certificates page (v2.0.0).
   Design: data/certificate-design.js (the ONE file for all certificate
   text, colours, fonts and layout — Aryan's sample template).
   Flow: a certificate appears ONLY when all three are true for a
   path + tier: (1) all 8 lessons done, (2) practice set complete,
   (3) the proctored exam passed review, with a real certificate ID
   (AICM-YYYY-NNNN) returned by the backend. No certificate is ever
   shown for unfinished or failed work, and an ID is never invented.
   Each certificate can be downloaded as a PNG (canvas render of the
   same design) or printed. */
(function () {
  'use strict';

  var listEl = document.getElementById('certificate-list');
  var emptyEl = document.getElementById('certificate-empty');
  var nameInput = document.getElementById('learner-name');
  var saveNameBtn = document.getElementById('save-name-btn');
  var D = (typeof ACM_CERT_DESIGN !== 'undefined') ? ACM_CERT_DESIGN : null;
  var shownIds = {};
  var linkedId = null;
  /* v2.5.0 — ids of the certificates earned on this device, so the
     typed claim name can be synced to the backend (see the save
     handler below). The Verify page then shows the printed name. */
  var earnedIds = [];

  function getLearnerName() {
    var saved = ACM.store.get('profile_name');
    if (saved) return saved;
    if (ACM.auth && ACM.auth.currentUser) {
      var user = ACM.auth.currentUser();
      if (user && user.name && !user.guest) return user.name;
      if (user && user.name) return user.name;
    }
    return 'Guest';
  }

  function getPathsData() {
    try {
      return (typeof ACM_DATA_PATHS !== 'undefined') ? ACM_DATA_PATHS : [];
    } catch (e) {
      return [];
    }
  }

  var PATH_LANG = {
    python: 'Python', c: 'C', cpp: 'C++', java: 'Java',
    javascript: 'JavaScript', dsa: 'DSA', sql: 'SQL',
    /* v2.4.2: web used to map to 'Web Development', a language the
       trainer has no questions for — its exam could never be unlocked.
       The Web path is JavaScript at heart, so use that for levels. */
    web: 'JavaScript', typescript: 'TypeScript', nodejs: 'Node.js', git: 'Git', html: 'HTML',
    css: 'CSS', react: 'React', dbms: 'DBMS', os: 'Operating Systems'
  };

  function practiceDone(pathId, tier) {
    var lang = PATH_LANG[pathId];
    var need = tier === 'hard' ? ['easy', 'intermediate', 'hard'] : ['easy', 'intermediate'];
    return need.every(function (lv) { return ACM.progress.passedLevel(lang, lv); });
  }

  function examRecord(pathId, tier) {
    var p = ACM.progress.get();
    return (p.exams && p.exams[pathId] && p.exams[pathId][tier]) || null;
  }

  /* Build the certificate DOM from the design file. */
  function buildCertificateEl(cert) {
    var wrap = document.createElement('article');
    wrap.className = 'cert';
    wrap.setAttribute('aria-label', 'Software Engineer Certificate for ' + cert.pathTitle + ' (' + cert.tierLabel + ')');
    var tierSuffix = D.tiers[cert.tier].suffix;
    var courseLine = cert.pathTitle + ' \u2014 ' + tierSuffix;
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

  /* PNG download: canvas render of the same design (white paper,
     blue + black + gold seal only). Fonts are loaded first when
     available; serif/script fallbacks are used otherwise. */
  function drawCertificate(canvas, cert, sigImg) {
    var ctx = canvas.getContext('2d');
    var W = 1500, H = 1050;
    canvas.width = W; canvas.height = H;
    var blue = D.colours.blue, black = D.colours.black, gold = D.colours.gold;
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, W, H);
    // Corner ribbons: diagonal blue/black stripes, all four corners.
    function ribbon(x, y, angle) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(260, 0); ctx.lineTo(0, 260); ctx.closePath();
      ctx.fillStyle = blue; ctx.fill();
      ctx.beginPath(); ctx.moveTo(40, 0); ctx.lineTo(150, 0); ctx.lineTo(0, 150); ctx.closePath();
      ctx.fillStyle = black; ctx.fill();
      ctx.beginPath(); ctx.moveTo(150, 0); ctx.lineTo(260, 0); ctx.lineTo(0, 260); ctx.lineTo(0, 150); ctx.closePath();
      ctx.fillStyle = blue; ctx.globalAlpha = 0.85; ctx.fill(); ctx.globalAlpha = 1;
      ctx.restore();
    }
    ribbon(0, 0, 0);
    ribbon(W, 0, Math.PI / 2);
    ribbon(0, H, -Math.PI / 2);
    ribbon(W, H, Math.PI);
    // Double blue border frame.
    ctx.strokeStyle = blue; ctx.lineWidth = 5; ctx.strokeRect(28, 28, W - 56, H - 56);
    ctx.lineWidth = 2; ctx.strokeRect(44, 44, W - 88, H - 88);
    // Faded AM watermark.
    ctx.save();
    ctx.globalAlpha = 0.06;
    ctx.fillStyle = blue;
    ctx.font = 'bold 520px Georgia, serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('AM', W / 2, H / 2 + 40);
    ctx.restore();
    // Brand.
    ctx.textAlign = 'center';
    ctx.fillStyle = black;
    ctx.font = 'bold 44px Arial, sans-serif';
    ctx.fillText('AI CODING', W / 2 + 40, 130);
    ctx.fillStyle = blue;
    ctx.fillText('MENTOR', W / 2 + 40, 180);
    ctx.fillStyle = black;
    ctx.font = '16px Arial, sans-serif';
    ctx.fillText('L E A R N   \u2022   C O D E   \u2022   G R O W', W / 2 + 40, 210);
    // Gold seal (medal): gold ring, black centre, white AM, ribbon
    // tails. Drawn once, in the bottom centre of the certificate.
    function drawSeal(cx, cy, s) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s, s);
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.arc(0, 0, 62, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = black;
      ctx.beginPath(); ctx.arc(0, 0, 50, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 34px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('AM', 0, 12);
      ctx.fillStyle = gold;
      ctx.beginPath(); ctx.moveTo(-18, 55); ctx.lineTo(-30, 100); ctx.lineTo(-10, 88); ctx.lineTo(0, 102); ctx.closePath(); ctx.fill();
      ctx.beginPath(); ctx.moveTo(18, 55); ctx.lineTo(30, 100); ctx.lineTo(10, 88); ctx.lineTo(0, 102); ctx.closePath(); ctx.fill();
      ctx.restore();
    }
    // Title.
    var titleFont = '"UnifrakturMaguntia", Georgia, serif';
    ctx.font = '64px ' + titleFont;
    var t1 = D.title.part1 + ' ';
    var t2 = D.title.part2;
    var w1 = ctx.measureText(t1).width, w2 = ctx.measureText(t2).width;
    var x0 = (W - w1 - w2) / 2;
    ctx.fillStyle = black; ctx.textAlign = 'left';
    ctx.fillText(t1, x0, 300);
    ctx.fillStyle = blue;
    ctx.fillText(t2, x0 + w1, 300);
    // Star divider.
    ctx.strokeStyle = blue; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(300, 340); ctx.lineTo(640, 340); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(860, 340); ctx.lineTo(1200, 340); ctx.stroke();
    ctx.fillStyle = blue; ctx.textAlign = 'center';
    ctx.font = '26px Georgia, serif';
    ctx.fillText('\u2605', W / 2 - 78, 350);
    ctx.fillText('\u2605', W / 2 - 28, 350);
    ctx.font = '38px Georgia, serif';
    ctx.fillText('\u2605', W / 2 + 28, 350);
    ctx.font = '26px Georgia, serif';
    ctx.fillText('\u2605', W / 2 + 78, 350);
    // Presented to + name.
    ctx.fillStyle = black;
    ctx.font = 'italic 30px Georgia, serif';
    ctx.fillText(D.texts.presentedTo, W / 2, 420);
    ctx.fillStyle = blue;
    ctx.font = '84px "Great Vibes", cursive';
    ctx.fillText(cert.name, W / 2, 520);
    ctx.strokeStyle = blue; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(300, 545); ctx.lineTo(1200, 545); ctx.stroke();
    // Completing line.
    ctx.fillStyle = black;
    ctx.font = 'italic 30px Georgia, serif';
    ctx.fillText(D.texts.completingPrefix + ' ', W / 2, 610);
    // Details row.
    ctx.font = '22px Arial, sans-serif';
    ctx.fillStyle = '#444444';
    ctx.fillText(D.texts.dateLabel + ' — ' + D.formatDate(cert.date), W / 2 - 380, 680);
    ctx.fillText(D.texts.idLabel + ' — ' + cert.id, W / 2, 680);
    ctx.font = '20px Arial, sans-serif';
    ctx.fillText(D.texts.verifyLabel + ' — ' + D.texts.verifyUrlPrinted, W / 2 + 380, 680);
    // Signature (left) + gold seal (bottom centre) + motto (very
    // bottom centre). Left: Aryan's style-10 image when loaded, else
    // the script-font name, with a blue underline. No second
    // signature and no text under the seal.
    ctx.font = '44px "Great Vibes", cursive';
    ctx.fillStyle = black;
    if (sigImg) {
      var iw = 300, ih = iw * sigImg.height / sigImg.width;
      ctx.drawImage(sigImg, 300 - iw / 2, 825 - ih - 6, iw, ih);
    } else {
      ctx.fillText(D.signatures.left.scriptText, 300, 800);
    }
    drawSeal(W / 2, 780, 0.8);
    ctx.strokeStyle = blue; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(150, 825); ctx.lineTo(450, 825); ctx.stroke();
    ctx.font = 'bold 24px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(D.signatures.left.name, 300, 865);
    ctx.font = 'italic 20px Georgia, serif';
    ctx.fillText(D.signatures.left.role, 300, 895);
    // Motto at the very bottom centre.
    ctx.fillStyle = blue;
    ctx.font = '18px Arial, sans-serif';
    ctx.fillText(D.texts.motto, W / 2, 990);
  }

  function downloadCert(cert) {
    /* Load Aryan's style-10 signature image for the PNG; null when it
       is not configured or cannot load (canvas falls back to the
       script-font name). Same-origin asset, so the canvas stays clean. */
    function loadSigImg() {
      var src = D.signatures.left && D.signatures.left.image;
      if (!src) return Promise.resolve(null);
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () { resolve(img); };
        img.onerror = function () { resolve(null); };
        img.src = src;
      });
    }
    function go(sigImg) {
      var canvas = document.createElement('canvas');
      drawCertificate(canvas, cert, sigImg || null);
      if (canvas.toBlob) {
        canvas.toBlob(function (blob) {
          if (!blob) { ACM.toast('Could not generate the certificate image.'); return; }
          var url = URL.createObjectURL(blob);
          var link = document.createElement('a');
          link.href = url;
          link.download = cert.id + '.png';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          URL.revokeObjectURL(url);
          ACM.toast('Certificate downloaded as ' + cert.id + '.png');
        }, 'image/png');
      } else {
        ACM.toast('Your browser does not support downloading the certificate image.');
      }
    }
    if (document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load('64px "UnifrakturMaguntia"'),
        document.fonts.load('84px "Great Vibes"'),
        document.fonts.load('44px "Great Vibes"'),
        loadSigImg()
      ]).then(function (results) { go(results[3]); }, function () { go(null); });
    } else {
      loadSigImg().then(go, function () { go(null); });
    }
  }

  /* The four buttons under every certificate: PNG image, PDF
     (print dialog, Save as PDF), Print, and Verify. One helper so
     the local certificates and the email-linked certificate below
     always offer exactly the same downloads. */
  function buildActions(cert) {
    var actions = document.createElement('div');
    actions.className = 'cert-actions no-print';
    var dl = document.createElement('button');
    dl.type = 'button'; dl.className = 'btn btn-primary'; dl.textContent = 'Download certificate (PNG)';
    dl.addEventListener('click', function () { downloadCert(cert); });
    var pdf = document.createElement('button');
    pdf.type = 'button'; pdf.className = 'btn btn-primary'; pdf.textContent = 'Download certificate (PDF)';
    pdf.addEventListener('click', function () {
      ACM.toast('In the print dialog, choose "Save as PDF" to download your certificate as a PDF.');
      window.print();
    });
    var pr = document.createElement('button');
    pr.type = 'button'; pr.className = 'btn btn-ghost'; pr.textContent = 'Print certificate';
    pr.addEventListener('click', function () { window.print(); });
    var vf = document.createElement('a');
    vf.className = 'btn btn-ghost';
    vf.href = 'verify.html?id=' + encodeURIComponent(cert.id);
    vf.textContent = 'Verify this certificate';
    actions.appendChild(dl); actions.appendChild(pdf); actions.appendChild(pr); actions.appendChild(vf);
    return actions;
  }

  /* A certificate opened from the result email (?id=AICM-...):
     fetch it from the backend and render it with the same design
     and the same download buttons, so the link works on any device
     — not only the browser where the exam was taken. Without this,
     the email link landed on an empty page. */
  function renderLinkedCertificate(id) {
    if (!id || shownIds[id]) return;
    shownIds[id] = true;
    if (!ACM.api || !ACM.api.get) return;
    ACM.api.get('/api/cert/verify/' + encodeURIComponent(id)).then(function (res) {
      if (!res || res.offline || res.valid !== true) {
        var note = document.createElement('div');
        note.className = 'card no-print';
        note.innerHTML = '<h2>Certificate link</h2><p>The certificate ID in this link could not be found' +
          ((res && res.offline) ? ' — the verification service could not be reached. Please try again in a little while.' : '. Check the link for typos (the format is AICM-YYYY-NNNN).') + '</p>';
        listEl.appendChild(note);
        return;
      }
      var tierKey = String(res.tier || '').toLowerCase() === 'hard' ? 'hard' : 'basic';
      /* v2.5.0 — the stored name is the truth: it is the name the
         learner claimed (synced by the save handler below), or the
         account name when nothing was claimed. The local name is only
         a fallback for a certificate whose stored name is empty. */
      var name = res.name || getLearnerName();
      var cert = {
        name: name === 'Guest' ? 'Learner' : name,
        pathTitle: res.path || '', tier: tierKey, tierLabel: D.tiers[tierKey].label,
        date: res.date || '', id: id
      };
      var card = document.createElement('div');
      card.className = 'cert-block';
      card.appendChild(buildCertificateEl(cert));
      card.appendChild(buildActions(cert));
      listEl.appendChild(card);
      emptyEl.hidden = true;
    }).catch(function () { /* offline: leave the empty state; nothing is claimed either way */ });
  }

  function renderCertificates() {
    var progress = ACM.progress.get();
    var name = getLearnerName();
    listEl.innerHTML = '';
    var shown = 0;
    shownIds = {};
    earnedIds = [];
    var earned = [];
    var pending = [];

    getPathsData().forEach(function (path) {
      var lessonIds = (path.lessons || []).map(function (l) { return l.id; });
      var entry = (progress.paths && progress.paths[path.id]) || {};
      var done = entry.lessons || [];
      var allLessons = lessonIds.length > 0 && lessonIds.every(function (id) { return done.indexOf(id) !== -1; });
      ['basic', 'hard'].forEach(function (tier) {
        var rec = examRecord(path.id, tier);
        var tierLabel = D.tiers[tier].label;
        if (rec && rec.status === 'passed' && rec.certificateId) {
          var cert = {
            name: name, pathTitle: path.title, tier: tier, tierLabel: tierLabel,
            date: rec.date || new Date().toISOString().slice(0, 10), id: rec.certificateId
          };
          shownIds[cert.id] = true;
          earnedIds.push(cert.id);
          earned.push(cert.pathTitle + ' \u2014 ' + tierLabel);
          var card = document.createElement('div');
          card.className = 'cert-block';
          card.appendChild(buildCertificateEl(cert));
          card.appendChild(buildActions(cert));
          listEl.appendChild(card);
          shown += 1;
        } else if (allLessons && practiceDone(path.id, tier) && rec && rec.status === 'under_review') {
          pending.push(path.title + ' (' + tierLabel + '): exam under review — the certificate appears here once the review passes.');
        } else if (allLessons && practiceDone(path.id, tier) && rec && rec.status === 'passed' && !rec.certificateId) {
          pending.push(path.title + ' (' + tierLabel + '): exam passed, but no certificate ID has arrived yet. Check again in a little while.');
        }
      });
    });

    var claimCourse = document.getElementById('claim-course');
    if (claimCourse) {
      claimCourse.textContent = earned.length > 0
        ? 'Course on your certificate: ' + earned.join(', ') + '.'
        : '';
    }
    if (shown === 0) {
      emptyEl.hidden = false;
    } else {
      emptyEl.hidden = true;
    }
    if (pending.length > 0) {
      var note = document.createElement('div');
      note.className = 'card no-print';
      note.innerHTML = '<h2>Certificates on the way</h2><ul>' +
        pending.map(function (p) { return '<li>' + ACM.esc(p) + '</li>'; }).join('') + '</ul>';
      listEl.appendChild(note);
    }
  }

  /* v2.4.2 — catalogue of every earnable certificate, with search and
     "Show more". The list is built from the real path data, so a new
     path appears here automatically. Only 10 show at first; each tap
     on Show more reveals 10 more. Status is honest: earned, under
     review, in progress (lessons done), or not started. */
  var catalogueShown = 10;
  var catalogueQuery = '';
  function catalogueEntries() {
    var progress = ACM.progress.get();
    var out = [];
    getPathsData().forEach(function (path) {
      var lessonIds = (path.lessons || []).map(function (l) { return l.id; });
      var entry = (progress.paths && progress.paths[path.id]) || {};
      var done = entry.lessons || [];
      var allLessons = lessonIds.length > 0 && lessonIds.every(function (id) { return done.indexOf(id) !== -1; });
      ['basic', 'hard'].forEach(function (tier) {
        var rec = examRecord(path.id, tier);
        var tierLabel = D.tiers[tier].label;
        var status, action, actionHref;
        if (rec && rec.status === 'passed' && rec.certificateId) {
          status = 'Earned — see your certificate above.';
          action = 'View certificate'; actionHref = 'certificate.html?id=' + encodeURIComponent(rec.certificateId);
        } else if (rec && rec.status === 'under_review') {
          status = 'Exam under review — the certificate appears here once the review passes.';
          action = 'Open path'; actionHref = 'paths.html';
        } else if (allLessons && practiceDone(path.id, tier)) {
          status = 'Ready for the exam — all 8 lessons and the practice set are done.';
          action = 'Take the exam'; actionHref = 'exam.html';
        } else if (done.length > 0) {
          status = done.length + ' of 8 lessons done.';
          action = 'Continue learning'; actionHref = 'paths.html';
        } else {
          status = 'Not started.';
          action = 'Start learning'; actionHref = 'paths.html';
        }
        out.push({
          title: path.title + ' — ' + tierLabel,
          search: (path.title + ' ' + tierLabel + ' ' + path.lang).toLowerCase(),
          pass: tier === 'hard' ? 'Pass: 95% or more (19/20).' : 'Pass: 90% or more (18/20).',
          status: status, action: action, actionHref: actionHref
        });
      });
    });
    return out;
  }
  function renderCatalogue() {
    var wrap = document.getElementById('cert-catalogue');
    var countEl = document.getElementById('cert-count');
    var moreBtn = document.getElementById('cert-show-more');
    if (!wrap) return;
    var all = catalogueEntries();
    var q = catalogueQuery.trim().toLowerCase();
    var filtered = q ? all.filter(function (e) { return e.search.indexOf(q) !== -1; }) : all;
    var visible = filtered.slice(0, catalogueShown);
    var html = '';
    visible.forEach(function (e) {
      html += '<article class="card"><h3>' + ACM.esc(e.title) + '</h3>' +
        '<p>' + ACM.esc(e.pass) + '</p>' +
        '<p>' + ACM.esc(e.status) + '</p>' +
        '<p><a class="btn btn-primary" href="' + ACM.esc(e.actionHref) + '">' + ACM.esc(e.action) + '</a></p></article>';
    });
    if (filtered.length === 0) {
      html = '<p class="empty-state">No certificate matches "' + ACM.esc(catalogueQuery.trim()) + '". Try another word, for example Python, React or Hard.</p>';
    }
    wrap.innerHTML = html;
    if (countEl) countEl.textContent = 'Showing ' + visible.length + ' of ' + filtered.length + ' certificates' + (q ? ' matching your search' : '') + ' (' + all.length + ' in total).';
    if (moreBtn) moreBtn.hidden = filtered.length <= catalogueShown;
  }

  document.addEventListener('DOMContentLoaded', function () {
    ACM.nav.render();
    var claimCard = document.getElementById('claim-card');
    var user = (ACM.auth && ACM.auth.currentUser) ? ACM.auth.currentUser() : null;
    if (claimCard && (!user || user.guest)) {
      claimCard.innerHTML = '<h2 id="name-heading">Claim your certificate</h2>' +
        '<p>Log in first — claiming a certificate needs an account, so the certificate is issued in your name.</p>' +
        '<p><a class="btn btn-primary" href="auth.html">Log in / Register</a></p>';
    }
    nameInput.value = getLearnerName() === 'Guest' ? '' : getLearnerName();
    saveNameBtn.addEventListener('click', function () {
      var name = nameInput.value.trim();
      if (!name) {
        ACM.toast('Enter a name first, or leave it blank to use your logged-in name.');
        return;
      }
      ACM.store.set('profile_name', name);
      /* v2.5.0 — sync the claimed name to the backend for every
         certificate earned on this device, so the Verify page and the
         email link show this name too (not the account name). The
         local save already happened, so the printed certificate is
         right even if the server cannot be reached right now. */
      if (earnedIds.length > 0 && ACM.api && ACM.api.post) {
        var pending = earnedIds.length;
        var failed = 0;
        earnedIds.forEach(function (id) {
          ACM.api.post('/api/cert/' + encodeURIComponent(id) + '/name', { name: name })
            .then(function (res) {
              if (!res || res.ok !== true) failed += 1;
              pending -= 1;
              if (pending === 0) {
                ACM.toast(failed === 0
                  ? 'Name saved. Your certificates will use this name.'
                  : 'Name saved on this device. The server could not be reached, so the name on already-issued certificates will update the next time you save it while online.');
              }
            })
            .catch(function () {
              failed += 1;
              pending -= 1;
              if (pending === 0) {
                ACM.toast('Name saved on this device. The server could not be reached, so the name on already-issued certificates will update the next time you save it while online.');
              }
            });
        });
      } else {
        ACM.toast('Name saved. Your certificates will use this name.');
      }
      renderCertificates();
      if (linkedId) renderLinkedCertificate(linkedId);
    });
    if (!D) {
      var note = document.createElement('p');
      note.className = 'empty-state';
      note.textContent = 'Certificate design data is not loaded yet. Please reload the page.';
      listEl.appendChild(note);
      return;
    }
    if (!getPathsData().length) {
      var note2 = document.createElement('p');
      note2.className = 'empty-state';
      note2.textContent = 'Learning-path data is not loaded yet, so completion cannot be verified right now. Finish lessons on the Paths page and come back — certificates are only issued for fully completed paths with a passed exam.';
      listEl.appendChild(note2);
    }
    renderCertificates();
    renderCatalogue();
    var searchInput = document.getElementById('cert-search');
    if (searchInput) {
      searchInput.addEventListener('input', function () {
        catalogueQuery = searchInput.value;
        catalogueShown = 10;
        renderCatalogue();
      });
    }
    var moreBtn = document.getElementById('cert-show-more');
    if (moreBtn) {
      moreBtn.addEventListener('click', function () {
        catalogueShown += 10;
        renderCatalogue();
      });
    }
    var params = new URLSearchParams(window.location.search);
    linkedId = params.get('id');
    if (linkedId) renderLinkedCertificate(linkedId);
  });
})();
