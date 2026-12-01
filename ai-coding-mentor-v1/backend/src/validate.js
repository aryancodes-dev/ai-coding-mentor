// src/validate.js — small shared input checks.
// Every route validates before touching the database: bad input gets
// a clear 400 error, never a crash and never a bad row.
function isEmail(e) {
  return typeof e === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
}

function isPassword(p) {
  return typeof p === 'string' && p.length >= 6 && p.length <= 128;
}

function isOtp(o) {
  return typeof o === 'string' && /^\d{6}$/.test(o);
}

function cleanStr(v, max) {
  if (typeof v !== 'string') return '';
  return v.trim().slice(0, max || 500);
}

module.exports = { isEmail, isPassword, isOtp, cleanStr };
