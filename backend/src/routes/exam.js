// src/routes/exam.js — certificate exam endpoints (v2.0.0).
//   POST /api/exam/start  { path, tier }           (auth) -> { attemptId, questions }
//   POST /api/exam/event  { attemptId, type, detail } (auth) -> logs anti-cheat event
//   POST /api/exam/submit { attemptId, answers }   (auth) -> { status:'under_review', reviewUntil }
//   GET  /api/exam/result/:attemptId               (auth, owner only)
//
// Honesty notes, written into the code:
// - The practice gate is enforced in the FRONTEND (it knows which
//   lessons the user finished). The backend also checks the stored
//   progress record when one exists; when no progress record exists at
//   all, the attempt is allowed and the gate is recorded as 'client'
//   on the attempt — the backend does NOT pretend it verified practice
//   it cannot see.
// - The correct answers NEVER leave the server: /api/exam/start sends
//   only { id, q, options } (shuffled), and the shuffled correct-answer
//   mapping is stored with the attempt for server-side scoring.
// - /api/exam/submit NEVER returns a pass/fail. The attempt goes into
//   the review queue (reviewDue = now + ACM_REVIEW_DELAY_MS, default
//   2 hours) and the review worker (src/review.js) decides later.
'use strict';

const express = require('express');
const crypto = require('crypto');
const { requireAuth } = require('../middleware/auth');
const { examEventLimiter } = require('../middleware/rateLimit');
const { getBank, PATHS, TIERS } = require('../data/exam-bank');
const { reviewDelayMs } = require('../review');
const { cleanStr } = require('../validate');

const EVENT_TYPES = ['tab-switch', 'blur', 'paste', 'copy', 'fullscreen-exit', 'resize'];
const MAX_EVENTS_PER_ATTEMPT = 200;

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Did the stored progress record show this path completed? Returns
// 'verified' when the record shows completion, 'client' otherwise
// (no record, or record does not show completion — the frontend gate
// is the authority there; see the header comment).
function practiceGate(db, userId, path) {
  const row = db.prepare('SELECT data FROM progress WHERE user_id = ?').get(userId);
  if (!row) return 'client';
  let p = {};
  try { p = JSON.parse(row.data || '{}'); } catch (e) { return 'client'; }
  const paths = p.paths;
  if (paths && typeof paths === 'object') {
    const v = paths[path];
    if (v === true) return 'verified';
    if (v && typeof v === 'object' && (v.completed === true || v.done === true || v.complete === true)) return 'verified';
  }
  if (Array.isArray(p.completedPaths) && p.completedPaths.includes(path)) return 'verified';
  return 'client';
}

function examRoutes(db) {
  const router = express.Router();

  // POST /api/exam/start
  router.post('/exam/start', requireAuth, (req, res) => {
    const path = cleanStr(req.body && req.body.path, 50);
    const tier = cleanStr(req.body && req.body.tier, 20);
    if (!PATHS.includes(path)) {
      return res.status(400).json({ ok: false, error: 'Unknown learning path. Use one of: ' + PATHS.join(', ') + '.' });
    }
    if (!TIERS.includes(tier)) {
      return res.status(400).json({ ok: false, error: 'Tier must be Basic or Hard.' });
    }
    const bank = getBank(path, tier);
    if (!bank || !bank.length) return res.status(400).json({ ok: false, error: 'No questions for this path and tier.' });

    // One active attempt per user per path+tier.
    const active = db.prepare(
      "SELECT id FROM exam_attempts WHERE user_id = ? AND path = ? AND tier = ? AND status IN ('started', 'under_review') ORDER BY started_at DESC LIMIT 1"
    ).get(req.user.id, path, tier);
    if (active) {
      return res.status(409).json({ ok: false, error: 'You already have an exam in review for this path and tier. Wait for the result before starting another.', attemptId: active.id });
    }

    // Shuffle questions and options server-side; store the mapping.
    const shuffled = shuffle(bank).map((item) => {
      const order = shuffle([0, 1, 2, 3]);
      return {
        id: item.id,
        q: item.q,
        options: order.map((i) => item.options[i]),
        answer: order.indexOf(item.answer), // server-side only
      };
    });
    const attemptId = crypto.randomUUID();
    const now = Date.now();
    const gate = practiceGate(db, req.user.id, path);
    db.prepare(`INSERT INTO exam_attempts (id, user_id, path, tier, status, questions, practice_gate, ip, user_agent, started_at)
      VALUES (?, ?, ?, ?, 'started', ?, ?, ?, ?, ?)`)
      .run(attemptId, req.user.id, path, tier, JSON.stringify(shuffled), gate,
        req.ip || req.socket.remoteAddress || '', req.headers['user-agent'] || '', now);
    // Client-safe questions: no answer field.
    const clientQuestions = shuffled.map(({ id, q, options }) => ({ id, q, options }));
    return res.status(201).json({ ok: true, attemptId, questions: clientQuestions });
  });

  // POST /api/exam/event
  router.post('/exam/event', requireAuth, examEventLimiter, (req, res) => {
    const attemptId = cleanStr(req.body && req.body.attemptId, 100);
    const type = cleanStr(req.body && req.body.type, 50);
    const detail = cleanStr(req.body && req.body.detail, 500);
    if (!attemptId || !EVENT_TYPES.includes(type)) {
      return res.status(400).json({ ok: false, error: 'A valid attemptId and event type are required. Types: ' + EVENT_TYPES.join(', ') + '.' });
    }
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ?').get(attemptId);
    if (!attempt) return res.status(404).json({ ok: false, error: 'Exam attempt not found.' });
    if (attempt.user_id !== req.user.id) return res.status(403).json({ ok: false, error: 'This exam attempt belongs to another user.' });
    if (attempt.status !== 'started') {
      return res.status(409).json({ ok: false, error: 'This exam attempt is already submitted.' });
    }
    const count = db.prepare('SELECT COUNT(*) AS n FROM exam_events WHERE attempt_id = ?').get(attemptId).n;
    if (count >= MAX_EVENTS_PER_ATTEMPT) {
      return res.status(429).json({ ok: false, error: 'Too many events logged for this attempt.' });
    }
    db.prepare('INSERT INTO exam_events (attempt_id, user_id, type, detail, created_at) VALUES (?, ?, ?, ?, ?)')
      .run(attemptId, req.user.id, type, detail, Date.now());
    return res.json({ ok: true });
  });

  // POST /api/exam/submit
  router.post('/exam/submit', requireAuth, (req, res) => {
    const attemptId = cleanStr(req.body && req.body.attemptId, 100);
    const answers = (req.body && req.body.answers) || {};
    if (!attemptId || typeof answers !== 'object' || Array.isArray(answers)) {
      return res.status(400).json({ ok: false, error: 'attemptId and answers (an object of question id -> option index) are required.' });
    }
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ?').get(attemptId);
    if (!attempt) return res.status(404).json({ ok: false, error: 'Exam attempt not found.' });
    if (attempt.user_id !== req.user.id) return res.status(403).json({ ok: false, error: 'This exam attempt belongs to another user.' });
    if (attempt.status !== 'started') {
      return res.status(409).json({ ok: false, error: 'This exam attempt has already been submitted.' });
    }
    let stored = [];
    try { stored = JSON.parse(attempt.questions || '[]'); } catch (e) { stored = []; }
    let score = 0;
    const total = stored.length;
    const normalised = {};
    for (const item of stored) {
      const raw = answers[item.id];
      const choice = typeof raw === 'number' ? raw : (raw && typeof raw.choice === 'number' ? raw.choice : null);
      normalised[item.id] = choice;
      if (choice === item.answer) score += 1;
    }
    const now = Date.now();
    const reviewUntil = now + reviewDelayMs();
    db.prepare(`UPDATE exam_attempts SET status = 'under_review', score = ?, total = ?,
      answers_json = ?, submitted_at = ?, submit_ip = ?, review_due = ? WHERE id = ?`)
      .run(score, total, JSON.stringify(normalised), now, req.ip || req.socket.remoteAddress || '', reviewUntil, attemptId);
    // NEVER a pass/fail here — the review worker decides after reviewDue.
    return res.json({ ok: true, status: 'under_review', reviewUntil: new Date(reviewUntil).toISOString() });
  });

  // GET /api/exam/result/:attemptId (owner only)
  router.get('/exam/result/:attemptId', requireAuth, (req, res) => {
    const attempt = db.prepare('SELECT * FROM exam_attempts WHERE id = ?').get(req.params.attemptId);
    if (!attempt) return res.status(404).json({ ok: false, error: 'Exam attempt not found.' });
    if (attempt.user_id !== req.user.id) return res.status(403).json({ ok: false, error: 'This exam attempt belongs to another user.' });
    // While the attempt is still under review the score must stay
    // hidden — otherwise the owner could infer they cleared the
    // score bar before the review finishes. Score/total are only
    // revealed once the review has decided passed/failed.
    const underReview = attempt.status === 'under_review';
    return res.json({
      ok: true,
      status: attempt.status,
      score: underReview ? null : attempt.score,
      total: underReview ? null : attempt.total,
      reason: attempt.reason || '',
      certificateId: attempt.certificate_id || null,
      reviewUntil: attempt.review_due ? new Date(attempt.review_due).toISOString() : null,
    });
  });

  return router;
}

module.exports = { examRoutes };
