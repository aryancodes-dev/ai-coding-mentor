// src/mailer.js — sends the Gmail OTP, honestly.
// - If SMTP is configured (SMTP_HOST + SMTP_USER + SMTP_PASS in .env),
//   the OTP is sent as a real Gmail email.
// - If SMTP is NOT configured, nothing is sent and nothing is faked:
//   sendOtpEmail() returns { sent: false, reason: 'not-configured' }.
// - The OTP code is NEVER returned in an API response and NEVER logged.
const nodemailer = require('nodemailer');

function emailConfigured() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

let transporter = null;
function getTransporter() {
  if (!emailConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    });
  }
  return transporter;
}

// Sends the OTP email. Returns { sent: true } or { sent: false, reason }.
// A failure to send is reported — never silently pretended.
async function sendOtpEmail(to, code) {
  const transport = getTransporter();
  if (!transport) return { sent: false, reason: 'not-configured' };
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: 'Your AI Coding Mentor login code: ' + code,
      text:
        'Hello,\n\n' +
        'Your AI Coding Mentor login code is: ' + code + '\n\n' +
        'It is valid for 10 minutes and can be used only once. ' +
        'If you did not ask for this code, ignore this email.\n\n' +
        '— AI Coding Mentor',
      html:
        '<div style="font-family:Arial,sans-serif;max-width:480px;margin:0 auto;">' +
        '<h2 style="color:#4f46e5;">Your AI Coding Mentor login code</h2>' +
        '<p style="font-size:28px;font-weight:bold;letter-spacing:6px;">' + code + '</p>' +
        '<p>It is valid for <b>10 minutes</b> and can be used only once. If you did not ask for this code, ignore this email.</p>' +
        '<p style="color:#667085;font-size:13px;">— AI Coding Mentor</p></div>',
    });
    return { sent: true };
  } catch (err) {
    console.error('[mailer] failed to send OTP email:', err.message);
    return { sent: false, reason: 'send-failed' };
  }
}

module.exports = { emailConfigured, sendOtpEmail, sendResultEmail };

// Sends the certificate exam result email (v2.0.0). Uses the beautiful
// HTML template in email-templates.js. Returns { sent: true } or
// { sent: false, reason } — if SMTP is not configured nothing is sent
// and nothing is claimed as sent.
async function sendResultEmail(to, data) {
  const transport = getTransporter();
  if (!transport) {
    console.log('[mailer] result email NOT sent — SMTP not configured (to ' + to + ', ' + data.path + ' ' + data.tier + ')');
    return { sent: false, reason: 'not-configured' };
  }
  const { resultEmail } = require('./email-templates');
  const tpl = resultEmail(data);
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject: tpl.subject,
      text: tpl.text,
      html: tpl.html,
    });
    return { sent: true };
  } catch (err) {
    console.error('[mailer] failed to send result email:', err.message);
    return { sent: false, reason: 'send-failed' };
  }
}
