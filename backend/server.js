// server.js — entry point for the AI Coding Mentor backend.
// Thin on purpose: all logic lives in src/db.js, src/middleware/*
// and src/routes/*.js. API only — the frontend lives on GitHub Pages.
require('dotenv').config();
const express = require('express');
const { initDb } = require('./src/db');
const { authRoutes } = require('./src/routes/auth');
const { dataRoutes } = require('./src/routes/data');
const { aiRoutes } = require('./src/routes/ai');
const { examRoutes } = require('./src/routes/exam');
const { certRoutes } = require('./src/routes/cert');
const { proRoutes, handleProWebhook } = require('./src/routes/pro');
const { adminRoutes } = require('./src/routes/admin');
const { publicRoutes } = require('./src/routes/public');
const { processDueReviews } = require('./src/review');
const { emailConfigured } = require('./src/mailer');

const app = express();
const PORT = process.env.PORT || 3000;
const db = initDb();

// Razorpay webhook FIRST, before express.json: Razorpay signs the RAW
// request body, so this route reads it with express.raw and keeps the
// raw bytes on req.rawBody for signature verification (src/routes/pro.js).
app.post('/api/pro/webhook', express.raw({ type: '*/*' }), (req, res) => {
  req.rawBody = Buffer.isBuffer(req.body) ? req.body : Buffer.from(req.body || '');
  handleProWebhook(db, req, res);
});

app.use(express.json({ limit: '1mb' }));

// Malformed JSON must return JSON, not Express's default HTML error page.
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ ok: false, error: 'Request body is not valid JSON.' });
  }
  if (err && err.type === 'entity.too.large') {
    return res.status(413).json({ ok: false, error: 'Request body is too large (max 1 MB).' });
  }
  next(err);
});

// Basic security headers (no dependency).
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'no-referrer');
  next();
});

// CORS stays wildcard '*' on purpose: the app runs on GitHub Pages
// (a different origin, and the user may also open it from a custom
// domain), so a fixed allow-list would break it. Auth still protects
// every per-user /api route — CORS alone never grants access.
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, PATCH, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});

// Health check — Render and the app use this to see if the server is awake.
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    status: 'alive',
    version: '2.1.0',
    apps: ['ai-coding-mentor'],
  });
});

// v1 routes (unchanged): auth (register / login / OTP) + progress,
// leaderboard and notes.
app.use('/api/auth', authRoutes(db));
app.use('/api', dataRoutes(db));
// v2.0.0 routes: server-side AI mentor, certificate exams + review,
// public certificate verification, Pro (Razorpay), admin.
app.use('/api', aiRoutes(db));
app.use('/api', examRoutes(db));
app.use('/api', certRoutes(db));
app.use('/api', proRoutes(db));
app.use('/api', adminRoutes(db));
// v2.5.0: public site config (ad settings). No auth, no database.
app.use('/api', publicRoutes());

// 404 for unknown API routes (keeps the JSON shape consistent).
app.use('/api', (req, res) => res.status(404).json({ ok: false, error: 'Unknown API route.' }));

// Any unexpected error is JSON too — never an HTML error page.
app.use((err, req, res, next) => {
  console.error('[server] unexpected error:', err && err.stack ? err.stack : err);
  res.status(500).json({ ok: false, error: 'Server error. Please try again.' });
});

// Certificate exam review worker: processes due attempts every 60s.
// (Also runnable on demand via POST /api/admin/review-now.)
const REVIEW_INTERVAL_MS = 60 * 1000;
const reviewTimer = setInterval(() => {
  try { processDueReviews(db); } catch (err) { console.error('[review] worker error:', err.message); }
}, REVIEW_INTERVAL_MS);
if (reviewTimer.unref) reviewTimer.unref();

// Only listen when run directly (`node server.js`). When required by
// scripts/test.js the app is exported without starting a server.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`\n  AI Coding Mentor backend v2.0.0 is running`);
    console.log(`  → http://localhost:${PORT}/api/health`);
    console.log(`  → Gmail OTP email: ${emailConfigured() ? 'CONFIGURED (SMTP)' : 'NOT configured — request-otp answers "Email not configured"'}`);
    console.log(`  → Live AI mentor: ${(process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY) ? 'server key configured' : 'NOT configured — offline fallback answers'}`);
    console.log(`  → Pro payments: ${(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET) ? 'Razorpay configured' : 'NOT configured — /api/pro/order answers payments_not_configured'}`);
    console.log(`  → Exam review worker: every 60s, delay ${process.env.ACM_REVIEW_DELAY_MS || 7200000} ms`);
    console.log(`  → Database: ${process.env.DB_PATH || './data/app.db'} (SQLite, single file)\n`);
  });
}

module.exports = { app, db };
