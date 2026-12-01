// src/routes/auth.js — register, login, Gmail OTP.
// OTP honesty, written into the code:
// - POST /api/auth/request-otp creates a REAL 6-digit OTP (crypto-random,
//   valid 10 minutes, single use) and stores it in the database.
// - If SMTP is configured, the code is sent as a real Gmail email.
// - If SMTP is NOT configured, no email is sent and nothing is faked:
//   the API answers { ok: false, message: 'Email not configured' }.
// - The OTP code is NEVER in an API response and NEVER logged anywhere.
// - POST /api/auth/verify-otp checks the code on the SERVER. A wrong or
//   expired code gets 401. A new email gets an account created, with the
//   name taken from the email prefix until the user sets one.
const express = require('express');
const crypto = require('crypto');
const { hashPassword, checkPassword, signToken } = require('../middleware/auth');
const { authLimiter, otpLimiter } = require('../middleware/rateLimit');
const { sendOtpEmail, emailConfigured } = require('../mailer');
const { isEmail, isPassword, isOtp, cleanStr } = require('../validate');

function authRoutes(db) {
  const router = express.Router();

  const publicUser = (u) => ({ id: u.id, name: u.name || '', email: u.email });

  // Name from the email prefix until the user sets a real one.
  function nameFromEmail(email) {
    const prefix = String(email).split('@')[0].replace(/[^a-zA-Z0-9._-]+/g, '');
    if (!prefix) return '';
    return prefix.charAt(0).toUpperCase() + prefix.slice(1);
  }

  // POST /api/auth/register  { name, email, password }
  router.post('/register', authLimiter, (req, res) => {
    const { name, email, password } = req.body || {};
    if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'A valid email is required.' });
    if (!isPassword(password)) return res.status(400).json({ ok: false, error: 'Password must be at least 6 characters.' });
    const lower = email.toLowerCase();
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(lower);
    if (existing && existing.password_hash) {
      return res.status(409).json({ ok: false, error: 'An account with this email already exists. Please log in.' });
    }
    const displayName = cleanStr(name, 100) || nameFromEmail(lower);
    if (existing && !existing.password_hash) {
      // OTP-only account (created by verify-otp, no password yet):
      // let the owner set a password here instead of blocking them.
      db.prepare('UPDATE users SET password_hash = ?, name = ? WHERE id = ?')
        .run(hashPassword(password), displayName, existing.id);
      const user = db.prepare('SELECT * FROM users WHERE id = ?').get(existing.id);
      return res.status(200).json({ ok: true, token: signToken(user), user: publicUser(user) });
    }
    const info = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)')
      .run(displayName, lower, hashPassword(password));
    const user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
    return res.status(201).json({ ok: true, token: signToken(user), user: publicUser(user) });
  });

  // POST /api/auth/login  { email, password }
  router.post('/login', authLimiter, (req, res) => {
    const { email, password } = req.body || {};
    if (!isEmail(email) || typeof password !== 'string' || password.length > 128) {
      return res.status(400).json({ ok: false, error: 'Email and password are required.' });
    }
    const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email.toLowerCase());
    if (!user || !checkPassword(password, user.password_hash)) {
      return res.status(401).json({ ok: false, error: 'Wrong email or password.' });
    }
    return res.json({ ok: true, token: signToken(user), user: publicUser(user) });
  });

  // POST /api/auth/request-otp  { email } — creates a real OTP, sends Gmail if configured.
  router.post('/request-otp', otpLimiter, async (req, res) => {
    const { email } = req.body || {};
    if (!isEmail(email)) return res.status(400).json({ ok: false, error: 'A valid email is required.' });
    if (!emailConfigured()) {
      return res.json({ ok: false, message: 'Email not configured' });
    }
    const lower = email.toLowerCase();
    const otp = String(crypto.randomInt(100000, 1000000));
    const expiresAt = Date.now() + 10 * 60 * 1000; // 10 minutes
    db.prepare('DELETE FROM otps WHERE email = ?').run(lower);
    db.prepare('INSERT INTO otps (email, otp, expires_at) VALUES (?, ?, ?)').run(lower, otp, expiresAt);

    const result = await sendOtpEmail(lower, otp);
    if (result.sent) {
      return res.json({ ok: true, message: 'OTP sent to your email. It is valid for 10 minutes.' });
    }
    return res.json({ ok: false, message: 'Email not configured' });
  });

  // POST /api/auth/verify-otp  { email, otp } — logs in, creating the account if new.
  router.post('/verify-otp', otpLimiter, (req, res) => {
    const { email, otp } = req.body || {};
    if (!isEmail(email) || !isOtp(otp)) {
      return res.status(400).json({ ok: false, error: 'Email and a 6-digit OTP are required.' });
    }
    const lower = email.toLowerCase();
    const row = db.prepare(
      'SELECT * FROM otps WHERE email = ? AND otp = ? AND expires_at > ? ORDER BY id DESC LIMIT 1'
    ).get(lower, otp, Date.now());
    if (!row) return res.status(401).json({ ok: false, error: 'Wrong or expired OTP.' });
    // Single use: delete the code now that it has been used.
    db.prepare('DELETE FROM otps WHERE id = ?').run(row.id);
    let user = db.prepare('SELECT * FROM users WHERE email = ?').get(lower);
    if (!user) {
      const info = db.prepare('INSERT INTO users (name, email, password_hash) VALUES (?, ?, NULL)')
        .run(nameFromEmail(lower), lower);
      user = db.prepare('SELECT * FROM users WHERE id = ?').get(info.lastInsertRowid);
    }
    return res.json({ ok: true, token: signToken(user), user: publicUser(user) });
  });

  return router;
}

module.exports = { authRoutes };
