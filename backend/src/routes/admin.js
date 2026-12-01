// src/routes/admin.js — admin endpoints (v2.0.0).
//   GET /api/admin/overview
//   GET /api/admin/attempts
//   GET /api/admin/certificates
//   POST /api/admin/review-now  — runs the review worker on demand
//                                 (so tests can force a review immediately)
// Admin check: the JWT user's email must equal ADMIN_EMAIL env var,
// otherwise 403. Password hashes and keys are NEVER included in any
// admin response.
'use strict';

const express = require('express');
const { requireAuth, requireAdmin } = require('../middleware/auth');
const { processDueReviews } = require('../review');

function adminRoutes(db) {
  const router = express.Router();
  const guard = [requireAuth, requireAdmin];

  router.get('/admin/overview', guard, (req, res) => {
    const users = db.prepare('SELECT COUNT(*) AS n FROM users').get().n;
    const proUsers = db.prepare("SELECT COUNT(*) AS n FROM users WHERE pro_until IS NOT NULL AND pro_until > datetime('now')").get().n;
    const attempts = db.prepare('SELECT status, COUNT(*) AS n FROM exam_attempts GROUP BY status').all();
    const certs = db.prepare('SELECT COUNT(*) AS n FROM certificates').get().n;
    const byStatus = {};
    for (const r of attempts) byStatus[r.status] = r.n;
    return res.json({ ok: true, users, proUsers, certificates: certs, attemptsByStatus: byStatus });
  });

  router.get('/admin/attempts', guard, (req, res) => {
    const rows = db.prepare(
      `SELECT a.id AS attemptId, a.user_id AS userId, u.name AS userName, u.email AS userEmail,
        a.path, a.tier, a.status, a.score, a.total, a.reason, a.certificate_id AS certificateId,
        a.practice_gate AS practiceGate, a.started_at AS startedAt, a.submitted_at AS submittedAt,
        a.review_due AS reviewDue
       FROM exam_attempts a LEFT JOIN users u ON u.id = a.user_id
       ORDER BY a.started_at DESC LIMIT 200`
    ).all();
    const attempts = rows.map((a) => {
      const counts = db.prepare(
        'SELECT type, COUNT(*) AS n FROM exam_events WHERE attempt_id = ? GROUP BY type'
      ).all(a.attemptId);
      const cheatFlags = {};
      for (const c of counts) cheatFlags[c.type] = c.n;
      return { ...a, cheatFlags };
    });
    return res.json({ ok: true, attempts });
  });

  router.get('/admin/certificates', guard, (req, res) => {
    const rows = db.prepare(
      `SELECT c.id, c.user_id AS userId, c.name, c.path, c.tier, c.score, c.total,
        c.attempt_id AS attemptId, c.issued_at AS issuedAt
       FROM certificates c ORDER BY c.issued_at DESC, c.id DESC LIMIT 200`
    ).all();
    return res.json({ ok: true, certificates: rows });
  });

  // Run the review worker now (admin only). Used by tests to force an
  // immediate review instead of waiting for the 2-hour review delay.
  router.post('/admin/review-now', guard, (req, res) => {
    const results = processDueReviews(db);
    return res.json({ ok: true, reviewed: results });
  });

  return router;
}

module.exports = { adminRoutes };
