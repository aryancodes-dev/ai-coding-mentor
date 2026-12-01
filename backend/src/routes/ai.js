// src/routes/ai.js — POST /api/ai (v2.0.0).
// Guests allowed; logged-in users send Authorization: Bearer <token>.
// The server calls Groq first, then Gemini, with the SERVER keys from
// env vars only (src/ai.js). Rate limit: 20 live questions per user
// per day (authed user id, or IP for guests). Offline fallback when no
// key is set, the limit is hit, or the providers fail — never a fake
// live answer, and never a key in any response.
'use strict';

const express = require('express');
const { optionalAuth } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimit');
const { answerQuestion } = require('../ai');
const { cleanStr } = require('../validate');

function aiRoutes(db) {
  const router = express.Router();

  router.post('/ai', aiLimiter, optionalAuth, async (req, res) => {
    const question = cleanStr(req.body && req.body.question, 4000);
    if (!question) return res.status(400).json({ ok: false, error: 'A question is required.' });
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const ownerKey = req.user ? 'user:' + req.user.id : 'ip:' + ip;
    try {
      const result = await answerQuestion(db, question, ownerKey);
      return res.json({ ok: true, answer: result.answer, source: result.source, ...(result.note ? { note: result.note } : {}) });
    } catch (err) {
      console.error('[ai] unexpected error:', err.message);
      return res.status(500).json({ ok: false, error: 'The AI mentor is unavailable right now. Please try again.' });
    }
  });

  return router;
}

module.exports = { aiRoutes };
