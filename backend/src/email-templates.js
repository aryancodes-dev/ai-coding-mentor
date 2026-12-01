// src/email-templates.js — beautiful HTML result email for certificate exams.
// Used by the review worker (src/review.js) via mailer.sendResultEmail().
// The template itself renders without SMTP configured; whether an email
// is actually sent is decided (and honestly reported) by the mailer.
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
  const verifyUrl = (process.env.ACM_PUBLIC_URL || 'https://ai-coding-mentor-backend.onrender.com')
    .replace(/\/$/, '') + '/api/cert/verify/' + encodeURIComponent(certificateId || '');
  const downloadUrl = certificateId && siteUrl
    ? siteUrl + '/certificate.html?id=' + encodeURIComponent(certificateId) : null;
  const pct = total ? Math.round((score / total) * 100) : 0;
  const title = passed ? 'You passed — congratulations!' : 'Your exam result is here';
  const accent = passed ? '#16a34a' : '#dc2626';
  const badge = passed ? 'PASSED' : 'NOT PASSED';
  const pathLabel = escapeHtml(path);
  const tierLabel = escapeHtml(tier);
  const nameLabel = escapeHtml(name || 'Learner');
  const reasonLine = (!passed && reason)
    ? '<p style="color:#475569;font-size:14px;line-height:1.6;">Reason: ' + escapeHtml(reason) + '</p>' : '';
  const certBlock = passed && certificateId
    ? '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:16px;margin:20px 0;">'
      + '<p style="margin:0 0 6px;font-size:14px;color:#166534;"><b>Your certificate ID:</b> ' + escapeHtml(certificateId) + '</p>'
      + (downloadUrl ? '<p style="margin:0 0 12px;"><a href="' + downloadUrl + '" style="display:inline-block;background:#4f46e5;color:#fff;text-decoration:none;padding:10px 18px;border-radius:8px;font-weight:600;">Download your certificate</a></p>' : '')
      + '<p style="margin:0;font-size:13px;color:#475569;">Anyone can verify it here:<br><a href="' + verifyUrl + '" style="color:#4f46e5;">' + verifyUrl + '</a></p></div>'
    : '<p style="color:#475569;font-size:14px;line-height:1.6;">Keep practising in the app — retake the exam when you are ready. Every lesson you finish brings the next attempt closer.</p>';

  const html =
    '<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#0f172a;">'
    + '<div style="background:linear-gradient(135deg,#4f46e5,#7c3aed);border-radius:14px 14px 0 0;padding:24px;text-align:center;">'
    + '<h1 style="color:#fff;margin:0;font-size:22px;">AI Coding Mentor</h1>'
    + '<p style="color:#e0e7ff;margin:6px 0 0;font-size:14px;">Certificate exam result</p></div>'
    + '<div style="border:1px solid #e2e8f0;border-top:none;border-radius:0 0 14px 14px;padding:24px;">'
    + '<h2 style="margin:0 0 4px;font-size:20px;">' + title + '</h2>'
    + '<p style="margin:0 0 16px;color:#475569;font-size:14px;">Hi ' + nameLabel + ', here is your result.</p>'
    + '<p style="margin:0;"><span style="display:inline-block;background:' + accent + ';color:#fff;font-weight:700;font-size:13px;letter-spacing:1px;padding:6px 14px;border-radius:999px;">' + badge + '</span></p>'
    + '<table style="width:100%;border-collapse:collapse;margin:20px 0;font-size:15px;">'
    + '<tr><td style="padding:8px 0;color:#64748b;">Learning path</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + pathLabel + '</td></tr>'
    + '<tr><td style="padding:8px 0;color:#64748b;">Tier</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + tierLabel + '</td></tr>'
    + '<tr><td style="padding:8px 0;color:#64748b;">Score</td><td style="padding:8px 0;text-align:right;font-weight:600;">' + score + ' / ' + total + ' (' + pct + '%)</td></tr>'
    + '</table>'
    + reasonLine + certBlock
    + '<p style="color:#94a3b8;font-size:12px;line-height:1.6;margin-top:24px;">This result was reviewed automatically after your exam was submitted. If you believe there is a mistake, reply to this email or contact support from inside the app.<br><br>— AI Coding Mentor</p>'
    + '</div></div>';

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
