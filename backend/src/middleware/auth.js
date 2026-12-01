// src/middleware/auth.js — JWT + bcrypt.
// Passwords are hashed with bcrypt and never stored in plain text.
// Tokens are JWT, valid 30 days. Every protected route uses requireAuth
// and then scopes every query to req.user.id — a user only ever sees
// their own rows.
//
// JWT_SECRET must come from the environment. In production the server
// refuses to start without it; outside production a dev default is
// used with a loud warning (never for real users).
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

if (!process.env.JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('[auth] FATAL: JWT_SECRET is not set. Set JWT_SECRET in the Render dashboard before starting.');
  }
  console.warn('[auth] WARNING: JWT_SECRET is not set. Using a dev secret — set JWT_SECRET in .env / on Render.');
}
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me-in-production';

function hashPassword(password) {
  return bcrypt.hashSync(password, 10);
}

function checkPassword(password, hash) {
  if (!hash) return false;
  try {
    return bcrypt.compareSync(password, hash);
  } catch (e) {
    return false;
  }
}

function signToken(user) {
  return jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: '30d' });
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) return res.status(401).json({ ok: false, error: 'Login required. Send Authorization: Bearer <token>.' });
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ ok: false, error: 'Login has expired. Please sign in again.' });
  }
}

// Optional auth (v2.0.0): guests may call the route without a token.
// If a Bearer token IS sent it must be valid; a bad token is rejected
// rather than silently treated as a guest.
function optionalAuth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;
  if (!token) { req.user = null; return next(); }
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ ok: false, error: 'Login has expired. Please sign in again.' });
  }
}

// Admin check (v2.0.0): the JWT user's email must equal ADMIN_EMAIL.
// If ADMIN_EMAIL is not set, nobody is admin.
function requireAdmin(req, res, next) {
  const adminEmail = (process.env.ADMIN_EMAIL || '').toLowerCase();
  if (!adminEmail) return res.status(403).json({ ok: false, error: 'Admin access is not configured.' });
  if (!req.user || String(req.user.email || '').toLowerCase() !== adminEmail) {
    return res.status(403).json({ ok: false, error: 'Admin access required.' });
  }
  next();
}

module.exports = { hashPassword, checkPassword, signToken, requireAuth, optionalAuth, requireAdmin };
