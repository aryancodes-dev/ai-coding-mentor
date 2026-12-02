// src/email-templates.js — beautiful HTML result email for certificate exams.
// Used by the review worker (src/review.js) via mailer.sendResultEmail().
// The template itself renders without SMTP configured; whether an email
// is actually sent is decided (and honestly reported) by the mailer.
// v2.2.0: redesigned in the blue/gold certificate brand (blue #0b4fd6,
// gold #c9a227, motto "CODE TODAY • LEAD TOMORROW"). Same subject and
// same plain-text version as v2.0 — only the HTML is new.
// v2.2.1: removed the "reply to this email" line — learners are directed
// to in-app support only, so replies do not pile into Aryan's Gmail.
// v2.2.2: footer now says the email was sent automatically and asks
// learners not to reply to it.
'use strict';

function escapeHtml(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

// siteUrl: the public frontend origin, from ACM_SITE_URL. If it is not
// set, the certificate download link is omitted and only the API verify
// link is shown — never a guessed or fake URL.
function resultEmail({ name, path, tier, score, total, passed, reason, certificateId }) {
  const siteUrl = (process.env.ACM_SITE_URL || '').replace(/\/$/, '');
  const verifyUrl = (process.env.ACM_PUBLIC_URL || 'https://ai-coding-mentor-backend-2w8r.onrender.com')
    .replace(/\/$/, '') + '/api/cert/verify/' + encodeURIComponent(certificateId || '');
  const downloadUrl = certificateId && siteUrl
    ? siteUrl + '/certificate.html?id=' + encodeURIComponent(certificateId) : null;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const passMarks = { Basic: 90, Hard: 95 };
  const passMark = passMarks[tier];
  const siteLink = 'https://aryancodes-dev.github.io/ai-coding-mentor/';
  const accent = passed ? '#16a34a' : '#dc2626';
  const badge = passed ? 'PASSED' : 'NOT PASSED';
  const pathLabel = escapeHtml(path);
  const tierLabel = escapeHtml(tier);
  const nameLabel = escapeHtml(name || 'Learner');
  const displayReason = reason === 'score below pass mark'
    ? 'Your score was below the pass mark for this tier.'
    : reason;
  const reasonLine = (!passed && displayReason)
    ? '<div style="background:#fef2f2;border:1px solid #fecaca;border-radius:12px;padding:14px 16px;margin:0 0 20px;">'
      + '<p style="margin:0;color:#991b1b;font-size:14px;line-height:1.6;"><b>Why:</b> ' + escapeHtml(displayReason) + '</p></div>' : '';
  const passMarkRow = passMark
    ? '<tr><td style="padding:8px 0;color:#64748b;">Pass mark</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + passMark + '%</td></tr>' : '';
  const certBlock = passed && certificateId
    ? '<div style="background:#fdf8e7;border:1px solid #c9a227;border-radius:12px;padding:20px;margin:20px 0;text-align:center;">'
      + '<p style="margin:0 0 4px;font-size:22px;color:#c9a227;">&#9733;</p>'
      + '<p style="margin:0 0 6px;font-size:17px;font-weight:bold;color:#0f172a;">Your certificate is ready</p>'
      + '<p style="margin:0 0 14px;font-size:14px;color:#166534;"><b>Certificate ID:</b> ' + escapeHtml(certificateId) + '</p>'
      + (downloadUrl ? '<p style="margin:0 0 12px;"><a href="' + downloadUrl + '" style="display:inline-block;background:#0b4fd6;color:#ffffff;text-decoration:none;padding:12px 24px;border-radius:999px;font-weight:600;">Download your certificate</a></p>' : '')
      + '<p style="margin:0;font-size:13px;color:#475569;line-height:1.6;">Share it anywhere — anyone can verify it here:<br><a href="' + verifyUrl + '" style="color:#0b4fd6;">' + verifyUrl + '</a></p></div>'
    : '<p style="color:#475569;font-size:14px;line-height:1.6;">Keep practising in the app — retake the exam when you are ready. Every lesson you finish brings the next attempt closer.</p>';

  const hero = passed
    ? '<p style="margin:0;text-align:center;font-size:34px;color:#c9a227;">&#9733;</p>'
      + '<h1 style="margin:8px 0 4px;text-align:center;font-size:24px;color:#0f172a;">Congratulations!</h1>'
      + '<p style="margin:0 0 20px;text-align:center;color:#475569;font-size:15px;line-height:1.6;">Hi ' + nameLabel + ', you passed the ' + pathLabel + ' (' + tierLabel + ') exam.</p>'
    : '<h1 style="margin:0 0 4px;text-align:center;font-size:24px;color:#0f172a;">Not passed &mdash; yet</h1>'
      + '<p style="margin:0 0 20px;text-align:center;color:#475569;font-size:15px;line-height:1.6;">Hi ' + nameLabel + ', here is your result for the ' + pathLabel + ' (' + tierLabel + ') exam.</p>';

  const html =
    '<div style="background:#eef2ff;padding:24px 12px;font-family:Arial,sans-serif;">'
    + '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">'
    + '<div style="background:linear-gradient(135deg,#0b4fd6,#0a3fae);padding:28px 24px 24px;text-align:center;">'
    + '<p style="margin:0;color:#ffffff;font-size:24px;font-weight:bold;">AI Coding Mentor</p>'
    + '<p style="margin:8px 0 0;color:#f2d06b;font-size:11px;letter-spacing:3px;">CODE TODAY &bull; LEAD TOMORROW</p></div>'
    + '<div style="padding:28px 24px;">'
    + hero
    + '<p style="margin:0;text-align:center;"><span style="display:inline-block;background:' + accent + ';color:#ffffff;font-weight:700;font-size:13px;letter-spacing:1px;padding:6px 14px;border-radius:999px;">' + badge + '</span></p>'
    + '<p style="margin:20px 0 0;text-align:center;"><span style="font-size:44px;font-weight:bold;color:' + accent + ';">' + pct + '%</span><br><span style="color:#64748b;font-size:14px;">' + score + ' / ' + total + ' correct</span></p>'
    + '<table style="width:100%;border-collapse:collapse;margin:20px 0 0;font-size:15px;">'
    + '<tr><td style="padding:8px 0;color:#64748b;">Learning path</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + pathLabel + '</td></tr>'
    + '<tr><td style="padding:8px 0;color:#64748b;">Tier</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + tierLabel + '</td></tr>'
    + '<tr><td style="padding:8px 0;color:#64748b;">Score</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + score + ' / ' + total + ' (' + pct + '%)</td></tr>'
    + passMarkRow
    + '</table>'
    + reasonLine + certBlock
    + '<p style="color:#94a3b8;font-size:12px;line-height:1.6;margin:24px 0 0;">This result was reviewed automatically after your exam was submitted. If you believe there is a mistake, contact support from inside the app.</p>'
    + '</div>'
    + '<div style="border-top:1px solid #e2e8f0;padding:18px 24px 22px;text-align:center;">'
    + '<p style="margin:0;color:#94a3b8;font-size:12px;line-height:1.6;">AI Coding Mentor &mdash; CODE TODAY &bull; LEAD TOMORROW<br><a href="' + siteLink + '" style="color:#0b4fd6;">aryancodes-dev.github.io/ai-coding-mentor</a><br>This email was sent automatically by AI Coding Mentor. Please don&rsquo;t reply to this email.</p>'
    + '</div></div></div>';

  const text = 'AI Coding Mentor — Certificate exam result\n\n'
    + 'Hi ' + (name || 'Learner') + ',\n\n'
    + badge + ' — ' + path + ' (' + tier + ')\n'
    + 'Score: ' + score + ' / ' + total + ' (' + pct + '%)\n'
    + (reason && !passed ? 'Reason: ' + reason + '\n' : '')
    + (passed && certificateId ? 'Certificate ID: ' + certificateId + '\nVerify: ' + verifyUrl + '\n'
      + (downloadUrl ? 'Download: ' + downloadUrl + '\n' : '') : '')
    + '\n— AI Coding Mentor\n';

  return { html, text, subject: 'AI Coding Mentor exam result: ' + path + ' (' + tier + ') — ' + badge };
}

module.exports = { resultEmail };
