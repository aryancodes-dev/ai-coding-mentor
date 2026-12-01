// src/routes/cert.js — GET /api/cert/verify/:id (v2.0.0, PUBLIC, no auth).
// Returns { valid: true, name, path, tier, date } when the certificate
// exists, else { valid: false }. Rate-limited (see rateLimit.js).
// Never exposes anything else about the user.
'use strict';

const express = require('express');
const { certVerifyLimiter } = require('../middleware/rateLimit');
const { cleanStr } = require('../validate');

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

  return router;
}

module.exports = { certRoutes };
