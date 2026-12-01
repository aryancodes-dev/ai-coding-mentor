/* AI Coding Mentor — Certificate design (v2.0.0).
   ============================================================
   THE ONE FILE for everything about the certificate. Change any
   text, colour, font or position HERE and every certificate in the
   app (certificate.html, verify.html, the PNG download) changes
   with it. Nothing about the certificate is hard-coded anywhere
   else — no other file holds certificate wording or colours.

   TEMPLATE: Aryan's latest sample certificate (workspace/user/files/
   1000046691_43_i3h8.png, sent 1 Dec 2026), recreated faithfully
   in HTML/CSS/SVG. The first sample (1000046687_21_tfz1.png) is
   superseded. When Aryan sends a new sample, update THIS file.

   NOTE ON THE VERIFY URL: the certificate prints the REAL live
   verify page — "https://aryancodes-dev.github.io/ai-coding-mentor/verify.html".
   NEVER print a domain Aryan does not own (the sample shows
   aicodingmentor.in, but that domain is NOT registered). When he
   picks his own domain (for example aicodingmentor.is-a.dev),
   update the ONE value verifyUrlPrinted below and every
   certificate changes with it. The clickable verify link (in the
   result email and on the site) uses liveVerifyUrl() — the same
   real page.

   LAYOUT (new sample, 1 Dec 2026): blue/black ribbon corners on
   ALL FOUR corners; NO seal at the top-right; the GOLD SEAL sits
   alone in the BOTTOM CENTRE (no text under it); the motto
   "CODE TODAY \u2022 LEAD TOMORROW" sits at the very bottom
   centre; NO laurel; the details row has icons and the label
   "Date of Issue"; the star divider has 4 stars (small, small,
   BIG, small).

   NOTE ON SIGNATURE AND SEAL (final, Aryan's decision): the
   LEFT side is Aryan's own chosen style #10 signature image
   (assets/signature-aryan.png), cropped from the 10 styles he
   sent (workspace/user/files/1000046690_22_sqdc.png). The seal
   is the GOLD SEAL of AI Coding Mentor in the bottom centre —
   NO second signature anywhere, NO "Authorized Signatory" text.
   One real signature (his, left) + one gold seal (centre), on
   every certificate, both tiers. NEVER ask for or use a real
   handwritten signature photo — the style-10 image IS the
   signature Aryan chose. If the image cannot load, the left
   signature falls back to the script-font name (see sigHtml).

   NOTE ON IDS: certificate IDs are AICM-YYYY-NNNN (for example
   AICM-2026-0001), sequential numbers, zero-padded to 4 digits.
   The backend owns the sequence and returns the real ID with the
   exam result; the frontend never invents an ID.
   ============================================================ */
var ACM_CERT_DESIGN = {
  brand: {
    name: 'AI Coding Mentor',
    shortName: 'AI CODING MENTOR',
    line1: 'AI CODING',
    line1Colour: 'black',
    line2: 'MENTOR',
    line2Colour: 'blue',
    tagline: 'LEARN \u2022 CODE \u2022 GROW',
    monogram: 'AM'
  },

  /* Main title — keep the exact words here so they are easy to change. */
  title: {
    part1: 'Software Engineer',
    part1Colour: 'black',
    part2: 'Certificate',
    part2Colour: 'blue',
    font: 'UnifrakturMaguntia',
    fontFallback: '"Old English Text MT", "UnifrakturMaguntia", Georgia, serif'
  },

  /* Two tiers. The tier name appears in the
     "for successfully completing [Path] — [Tier]" line and in the
     design data only, so Aryan can rename the tiers in this one file.
     The main title is always "Software Engineer Certificate" — the
     old "Certified Coder" / "Expert Coder" titles are NOT used. */
  tiers: {
    basic: { id: 'basic', label: 'Basic', passPercent: 90, suffix: 'Basic' },
    hard: { id: 'hard', label: 'Hard', passPercent: 95, suffix: 'Hard' }
  },

  texts: {
    presentedTo: 'This certificate is proudly presented to',
    completingPrefix: 'for successfully completing',
    dateLabel: 'Date of Issue',
    idLabel: 'Certificate ID',
    verifyLabel: 'Verify at',
    motto: 'CODE TODAY \u2022 LEAD TOMORROW',
    /* The printed verify URL (see the NOTE at the top of this file). */
    verifyUrlPrinted: 'https://aryancodes-dev.github.io/ai-coding-mentor/verify.html'
  },

  signatures: {
    left: {
      /* Aryan's chosen signature, style #10 (see NOTE above). */
      image: 'assets/signature-aryan.png',
      scriptText: 'Aryan Kumar Shah',
      name: 'Aryan Kumar Shah',
      role: 'Founder, AI Coding Mentor'
    },
    /* No right-side signature or seal: the gold seal sits alone in
       the bottom centre (see sealHtml below). */
  },

  colours: {
    paper: '#ffffff',
    blue: '#0b4fd6',
    blueDark: '#0a3fae',
    blueLight: '#dbe7ff',
    black: '#111111',
    gold: '#c9a227',
    goldDark: '#a8842a',
    goldLight: '#f2d06b',
    muted: '#444444'
  },

  fonts: {
    title: '"UnifrakturMaguntia", "Old English Text MT", Georgia, serif',
    script: '"Great Vibes", "Pinyon Script", cursive',
    serif: 'Georgia, "Times New Roman", serif',
    sans: 'Arial, Helvetica, sans-serif',
    /* Google Fonts loaded by certificate.html / verify.html. */
    googleFontsUrl: 'https://fonts.googleapis.com/css2?family=Great+Vibes&family=UnifrakturMaguntia&display=swap'
  },

  /* Certificate ID format: AICM-YYYY-NNNN, sequential, zero-padded. */
  id: {
    prefix: 'AICM',
    sequenceDigits: 4,
    example: 'AICM-2026-0001'
  },

  /* Inline SVG art, shared by every certificate surface. */
  art: {
    /* "AM" logo: blue letter A, black letter M, black swoosh. */
    amLogo: '<svg viewBox="0 0 120 90" role="img" aria-label="AI Coding Mentor logo" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M18 82 L52 10 L66 10 L100 82 L84 82 L74 58 L40 58 L30 82 Z" fill="#0b4fd6"/>' +
      '<path d="M46 44 L57 18 L68 44 Z" fill="#ffffff"/>' +
      '<path d="M62 82 L62 34 L74 52 L86 30 L98 30 L98 82 L86 82 L86 52 L76 68 L70 58 L70 82 Z" fill="#111111"/>' +
      '<path d="M8 74 Q 55 30 112 22 Q 60 44 22 82 Q 12 80 8 74 Z" fill="#111111"/>' +
      '</svg>',
    /* Large faded AM watermark for the certificate background. */
    amWatermark: '<svg viewBox="0 0 120 90" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">' +
      '<path d="M18 82 L52 10 L66 10 L100 82 L84 82 L74 58 L40 58 L30 82 Z" fill="#0b4fd6"/>' +
      '<path d="M62 82 L62 34 L74 52 L86 30 L98 30 L98 82 L86 82 L86 52 L76 68 L70 58 L70 82 Z" fill="#111111"/>' +
      '<path d="M8 74 Q 55 30 112 22 Q 60 44 22 82 Q 12 80 8 74 Z" fill="#111111"/>' +
      '</svg>',
    /* Gold seal: rosette + laurel + black centre + white AM + ribbon tails. */
    goldSeal: '<svg viewBox="0 0 120 150" role="img" aria-label="Gold seal" xmlns="http://www.w3.org/2000/svg">' +
      '<path d="M42 96 L30 138 L46 128 L58 138 Z" fill="#c9a227"/>' +
      '<path d="M78 96 L90 138 L74 128 L62 138 Z" fill="#d4af37"/>' +
      '<g fill="#c9a227">' +
      '<path d="M60 4 L64 14 L74 10 L70 20 L80 20 L72 27 L80 33 L70 34 L72 44 L62 40 L60 50 L58 40 L48 44 L50 34 L40 33 L48 27 L40 20 L50 20 L46 10 L56 14 Z"/>' +
      '</g>' +
      '<circle cx="60" cy="60" r="46" fill="#c9a227"/>' +
      '<circle cx="60" cy="60" r="40" fill="#111111"/>' +
      '<circle cx="60" cy="60" r="36" fill="none" stroke="#c9a227" stroke-width="1.5" stroke-dasharray="2 3"/>' +
      '<g fill="none" stroke="#c9a227" stroke-width="2" stroke-linecap="round">' +
      '<path d="M28 60 Q 30 78 44 88"/>' +
      '<path d="M92 60 Q 90 78 76 88"/>' +
      '<path d="M30 50 Q 36 66 34 80"/>' +
      '<path d="M90 50 Q 84 66 86 80"/>' +
      '</g>' +
      '<g fill="#c9a227">' +
      '<circle cx="30" cy="52" r="2"/><circle cx="33" cy="66" r="2"/><circle cx="38" cy="80" r="2"/>' +
      '<circle cx="90" cy="52" r="2"/><circle cx="87" cy="66" r="2"/><circle cx="82" cy="80" r="2"/>' +
      '</g>' +
      '<text x="60" y="72" text-anchor="middle" font-family="Georgia, serif" font-weight="bold" font-size="26" fill="#ffffff">AM</text>' +
      '</svg>',
  },

  /* Small blue icons for the details row (calendar, badge, link). */
  icons: {
    calendar: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0b4fd6" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><circle cx="8" cy="14" r="1" fill="#0b4fd6"/><circle cx="12" cy="14" r="1" fill="#0b4fd6"/><circle cx="16" cy="14" r="1" fill="#0b4fd6"/><circle cx="8" cy="17" r="1" fill="#0b4fd6"/><circle cx="12" cy="17" r="1" fill="#0b4fd6"/></svg>',
    badge: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0b4fd6" stroke-width="2" stroke-linecap="round" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="2"/><circle cx="12" cy="10" r="3.5"/><path d="M12 13.5v3M9.5 19l2.5-2 2.5 2"/></svg>',
    link: '<svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="#0b4fd6" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.5 1.5"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7L12.5 18.5"/></svg>'
  }
};

/* Signature block HTML for the LEFT side: the style-10 signature
   image when configured, falling back to the script-font name if
   the image cannot load. The gold seal is NOT a signature side
   any more — it sits alone in the bottom centre (see sealHtml).
   Used by certificate.html and verify.html so both show the same
   footer. */
ACM_CERT_DESIGN.sigHtml = function (side) {
  var s = ACM_CERT_DESIGN.signatures[side];
  if (!s) return '';
  function esc(x) {
    return String(x == null ? '' : x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  var name = '<div class="cert-sig-name">' + esc(s.name) + '</div>' +
    '<div class="cert-sig-role">' + esc(s.role) + '</div>';
  if (s.seal) {
    return '<div class="cert-sig cert-sig-seal"><div class="cert-seal-inline" aria-hidden="true">' + ACM_CERT_DESIGN.art.goldSeal + '</div>' + name + '</div>';
  }
  if (s.image) {
    return '<div class="cert-sig"><img class="cert-sig-img" src="' + esc(s.image) + '" alt="Signature of ' + esc(s.name) + '" data-fallback="' + esc(s.scriptText) + '" onerror="var t=this.getAttribute(\'data-fallback\');var d=document.createElement(\'div\');d.className=\'cert-sig-script\';d.textContent=t;this.replaceWith(d);">' + name + '</div>';
  }
  return '<div class="cert-sig"><div class="cert-sig-script">' + esc(s.scriptText) + '</div>' + name + '</div>';
};

/* Gold seal block HTML for the bottom centre of the certificate:
   the seal alone, with no name or role text under it. */
ACM_CERT_DESIGN.sealHtml = function () {
  return '<div class="cert-seal-center" aria-hidden="true">' + ACM_CERT_DESIGN.art.goldSeal + '</div>';
};

/* Format a certificate ID from a year and a sequence number:
   formatId(2026, 1) -> "AICM-2026-0001". The backend owns the
   sequence; this only formats what the backend returns. */
ACM_CERT_DESIGN.formatId = function (year, seq) {
  var y = String(year || new Date().getFullYear());
  var n = String(seq == null ? 1 : seq);
  while (n.length < ACM_CERT_DESIGN.id.sequenceDigits) n = '0' + n;
  return ACM_CERT_DESIGN.id.prefix + '-' + y + '-' + n;
};

/* The live verify page URL for a certificate ID (the real link to use
   in emails and on the site — never the future printed domain). */
ACM_CERT_DESIGN.liveVerifyUrl = function (certId) {
  return 'https://aryancodes-dev.github.io/ai-coding-mentor/verify.html?id=' + encodeURIComponent(certId);
};

/* "01 Dec 2026" style date for the certificate details row. */
ACM_CERT_DESIGN.formatDate = function (isoDate) {
  var d = isoDate ? new Date(isoDate) : new Date();
  if (isNaN(d.getTime())) return String(isoDate || '');
  var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return String(d.getDate()).padStart(2, '0') + ' ' + months[d.getMonth()] + ' ' + d.getFullYear();
};
