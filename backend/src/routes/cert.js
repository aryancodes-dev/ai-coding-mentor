// src/routes/cert.js — GET /api/cert/verify/:id (v2.0.0, PUBLIC, no auth).
// Returns { valid: true, name, path, tier, date } when the certificate
// exists, else { valid: false }. Rate-limited (see rateLimit.js).
// Never exposes anything else about the user.
// v2.5.0 — POST /api/cert/:id/name (auth required): the learner's
// claimed name. The certificate page lets the learner type the name
// to print; that name used to live only in the browser, so the Verify
// page and the email link showed the account name instead. Now the
// typed name is stored on the certificate row itself (owner only),
// and verify returns it — the printed name and the verified name
// finally agree. The account name is never changed by this.
'use strict';

const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { certVerifyLimiter, makeLimiter } = require('../middleware/rateLimit');
const { cleanStr } = require('../validate');

const certNameLimiter = makeLimiter({ windowMs: 15 * 60 * 1000, max: 30 });

function certRoutes(db) {
  const router = express.Router();

  router.get('/cert/verify/:id', certVerifyLimiter, (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const row = db.prepare(
      'SELECT id, name, path, tier, issued_at FROM certificates WHERE id = ?'
    ).get(id);
    if (!row) return res.json({ valid: false });
    return res.json({
      valid: true,
      name: row.name,
      path: row.path,
      tier: row.tier,
      date: row.issued_at,
    });
  });

  /* v2.5.0 — store the learner's claimed name on their own
     certificate. Only the owner (JWT user id matches the row) may
     change it; anyone else gets a 403 and learns nothing about
     whether the id exists beyond "not found" for a missing row. */
  router.post('/cert/:id/name', certNameLimiter, requireAuth, (req, res) => {
    const id = cleanStr(req.params.id, 100);
    const raw = cleanStr(req.body && req.body.name, 100);
    // Strip control characters; keep the visible name as typed.
    const name = raw.replace(/[\u0000-\u001F\u007F]/g, '').trim();
    if (!id) return res.status(400).json({ ok: false, error: 'A certificate ID is required.' });
    if (name.length < 2) return res.status(400).json({ ok: false, error: 'Enter a name of at least 2 characters.' });
    if (/^\d+$/.test(name)) return res.status(400).json({ ok: false, error: 'Enter a real name, not only numbers.' });
    if (/[<>]/.test(name)) return res.status(400).json({ ok: false, error: 'The name cannot contain < or >.' });
    const row = db.prepare('SELECT user_id FROM certificates WHERE id = ?').get(id);
    if (!row) return res.status(404).json({ ok: false, error: 'Certificate not found.' });
    if (String(row.user_id) !== String(req.user.id)) {
      return res.status(403).json({ ok: false, error: 'This certificate belongs to another learner.' });
    }
    db.prepare('UPDATE certificates SET name = ? WHERE id = ?').run(name, id);
    return res.json({ ok: true, name: name });
  });

  return router;
}

module.exports = { certRoutes };
