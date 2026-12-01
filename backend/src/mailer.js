// src/mailer.js — sends the Gmail OTP + certificate result emails, honestly.
// v2.2.0: OTP email redesigned with the blue/gold AI Coding Mentor brand
// (same subject and same plain-text version — only the HTML is new).
// v2.2.2: footer now says the email was sent automatically and asks
// learners not to reply to it.
//
// HOW EMAIL LEAVES THIS SERVER (v2.1.0):
// 1. BREVO HTTPS API first (BREVO_API_KEY + BREVO_SENDER_EMAIL).
//    Brevo sends over HTTPS (port 443), which Render's free tier does NOT
//    block. Free tier: 300 emails/day. The sender email must be verified
//    in Brevo (Brevo dashboard -> add a Sender, click the confirmation
//    link) — no custom domain needed, any verified Gmail works, and the
//    mail can go to ANY user, not just the account owner.
// 2. SMTP (Gmail app password) as fallback, for local dev and paid hosts.
//    WARNING: Render's FREE tier blocks outbound SMTP ports 25/465/587 —
//    a Gmail SMTP connection from Render free HANGS (never fails fast),
//    which used to hang the whole OTP request. So the SMTP transport now
//    has short timeouts (10s connect / 15s socket): on Render free it
//    fails fast instead of hanging forever. Use Brevo on Render free.
// - If NO email transport is configured, nothing is sent and nothing is
//   faked: sendOtpEmail() returns { sent: false, reason: 'not-configured' }.
// - The OTP code is NEVER returned in an API response and NEVER logged.
const nodemailer = require('nodemailer');

// --- Brevo (HTTPS API, works on Render free) -------------------------------
function brevoConfigured() {
  return !!(process.env.BREVO_API_KEY && process.env.BREVO_SENDER_EMAIL);
}

function fetchWithTimeout(url, options, ms) {
  const ctrl = new AbortController();
  // 30s: Brevo's email endpoint can take several seconds to answer from
  // a free Render service; 15s proved too tight in testing (a valid send
  // must never be cut off). A dead Brevo still fails here, never hangs.
  const timer = setTimeout(() => ctrl.abort(), ms || 30000);
  return fetch(url, { ...options, signal: ctrl.signal })
    .finally(() => clearTimeout(timer));
}

// Sends one email through Brevo's HTTPS API. Returns true on success.
async function sendViaBrevo(to, subject, text, html) {
  if (!brevoConfigured()) return false;
  try {
    const res = await fetchWithTimeout('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-key': process.env.BREVO_API_KEY,
      },
      body: JSON.stringify({
        sender: { name: 'AI Coding Mentor', email: process.env.BREVO_SENDER_EMAIL },
        to: [{ email: to }],
        subject: subject,
        textContent: text,
        htmlContent: html,
      }),
    }, 30000);
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error('[mailer] Brevo rejected the email:', res.status, body.slice(0, 200));
      return false;
    }
    return true;
  } catch (err) {
    console.error('[mailer] Brevo send failed:', err.message);
    return false;
  }
}

// --- SMTP (Gmail app password) — fallback only -----------------------------
function smtpConfigured() {
  return !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);
}

function emailConfigured() {
  return brevoConfigured() || smtpConfigured();
}

let transporter = null;
function getTransporter() {
  if (!smtpConfigured()) return null;
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: Number(process.env.SMTP_PORT || 465) === 465,
      auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
      // Fail fast instead of hanging forever when the port is blocked
      // (Render free tier): 10s to connect, 15s for the whole send.
      connectionTimeout: 10000,
      socketTimeout: 15000,
    });
  }
  return transporter;
}

// One send path for every email: Brevo first, SMTP fallback.
// Returns { sent: true } or { sent: false, reason }.
async function sendMail(to, subject, text, html, logTag) {
  if (brevoConfigured()) {
    if (await sendViaBrevo(to, subject, text, html)) return { sent: true };
    console.error('[mailer] Brevo failed for ' + logTag + ' — trying SMTP fallback.');
    if (!smtpConfigured()) return { sent: false, reason: 'send-failed' };
  }
  const transport = getTransporter();
  if (!transport) return { sent: false, reason: 'not-configured' };
  try {
    await transport.sendMail({
      from: process.env.SMTP_FROM || process.env.SMTP_USER,
      to,
      subject,
      text,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error('[mailer] failed to send ' + logTag + ' email:', err.message);
    return { sent: false, reason: 'send-failed' };
  }
}

// Sends the OTP email. Returns { sent: true } or { sent: false, reason }.
// A failure to send is reported — never silently pretended.
async function sendOtpEmail(to, code) {
  const text =
    'Hello,\n\n' +
    'Your AI Coding Mentor login code is: ' + code + '\n\n' +
    'It is valid for 10 minutes and can be used only once. ' +
    'If you did not ask for this code, ignore this email.\n\n' +
    '— AI Coding Mentor';
  const siteUrl = 'https://aryancodes-dev.github.io/ai-coding-mentor/';
  const html =
    '<div style="background:#eef2ff;padding:24px 12px;font-family:Arial,sans-serif;">'
    + '<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;overflow:hidden;">'
    + '<div style="background:linear-gradient(135deg,#0b4fd6,#0a3fae);padding:28px 24px 24px;text-align:center;">'
    + '<p style="margin:0;color:#ffffff;font-size:24px;font-weight:bold;">AI Coding Mentor</p>'
    + '<p style="margin:8px 0 0;color:#f2d06b;font-size:11px;letter-spacing:3px;">CODE TODAY &bull; LEAD TOMORROW</p></div>'
    + '<div style="padding:28px 24px;">'
    + '<h1 style="margin:0 0 8px;font-size:20px;color:#0f172a;">Your login code</h1>'
    + '<p style="margin:0 0 20px;color:#475569;font-size:15px;line-height:1.6;">Use the code below to log in. It is valid for <b>10 minutes</b> and can be used only once.</p>'
    + '<div style="background:#eef4ff;border:2px dashed #0b4fd6;border-radius:12px;padding:22px 12px;text-align:center;">'
    + '<p style="margin:0;color:#0b4fd6;font-size:38px;font-weight:bold;letter-spacing:10px;">' + code + '</p></div>'
    + '<p style="margin:16px 0 0;text-align:center;color:#64748b;font-size:13px;">Valid for 10 minutes &middot; One-time use</p>'
    + '<p style="margin:20px 0 0;color:#64748b;font-size:13px;line-height:1.6;">If you didn&rsquo;t ask for this code, just ignore this email. We will never ask you for your code.</p>'
    + '</div>'
    + '<div style="border-top:1px solid #e2e8f0;padding:18px 24px 22px;text-align:center;">'
    + '<p style="margin:0;color:#94a3b8;font-size:12px;line-height:1.6;">AI Coding Mentor &mdash; CODE TODAY &bull; LEAD TOMORROW<br><a href="' + siteUrl + '" style="color:#0b4fd6;">aryancodes-dev.github.io/ai-coding-mentor</a><br>This email was sent automatically by AI Coding Mentor. Please don&rsquo;t reply to this email.</p>'
    + '</div></div></div>';
  return sendMail(to, 'Your AI Coding Mentor login code: ' + code, text, html, 'OTP');
}

module.exports = { emailConfigured, sendOtpEmail, sendResultEmail };

// Sends the certificate exam result email (v2.0.0). Uses the beautiful
// HTML template in email-templates.js. Returns { sent: true } or
// { sent: false, reason } — if no email transport is configured nothing
// is sent and nothing is claimed as sent.
async function sendResultEmail(to, data) {
  if (!emailConfigured()) {
    console.log('[mailer] result email NOT sent — no email transport configured (to ' + to + ', ' + data.path + ' ' + data.tier + ')');
    return { sent: false, reason: 'not-configured' };
  }
  const { resultEmail } = require('./email-templates');
  const tpl = resultEmail(data);
  return sendMail(to, tpl.subject, tpl.text, tpl.html, 'result');
}
