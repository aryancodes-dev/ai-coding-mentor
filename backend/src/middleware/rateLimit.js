// src/middleware/rateLimit.js — tiny in-memory rate limiter, no dependency.
// Keeps auth endpoints from being hammered: each IP gets `max` requests
// per `windowMs`. Counts live in memory only, so they reset on restart —
// good enough for a small free-tier service.
function makeLimiter({ windowMs, max }) {
  const hits = new Map(); // ip -> { count, resetAt }
  return function limiter(req, res, next) {
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const now = Date.now();
    const entry = hits.get(ip);
    if (!entry || now > entry.resetAt) {
      hits.set(ip, { count: 1, resetAt: now + windowMs });
      return next();
    }
    entry.count += 1;
    if (entry.count > max) {
      return res.status(429).json({ ok: false, error: 'Too many attempts. Please wait a few minutes and try again.' });
    }
    return next();
  };
}

// General auth endpoints (register / login): 30 tries per 15 minutes.
const authLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 30 });
// OTP endpoints (request / verify): 10 tries per 15 minutes.
const otpLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 10 });
// AI mentor (v2.0.0): 30 requests per 15 minutes per IP (the daily live
// limit of 20 is tracked separately in SQLite by src/ai.js).
const aiLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 30 });
// Public certificate verification (v2.0.0): 60 checks per 15 minutes per IP.
const certVerifyLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 60 });
// Exam event logging (v2.0.0): 120 events per 15 minutes per IP.
const examEventLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 120 });

module.exports = { makeLimiter, authLimiter, otpLimiter, aiLimiter, certVerifyLimiter, examEventLimiter };
