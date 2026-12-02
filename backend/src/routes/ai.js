// src/routes/ai.js — POST /api/ai (v2.1.0).
// Guests allowed; logged-in users send Authorization: Bearer <token>.
// The server calls Groq first, then Gemini, with the SERVER keys from
// env vars only (src/ai.js). Rate limit: 20 live questions per user
// per day (authed user id, or IP for guests). Offline fallback when no
// key is set, the limit is hit, or the providers fail — never a fake
// live answer, and never a key in any response.
// v2.1: the body may also carry an optional `history` array of recent
// { role, content } exchanges, so the mentor remembers the conversation.
// History is validated (max 6 turns, 2000 chars each) and never trusted
// blindly — malformed entries are dropped in src/ai.js.
'use strict';

const express = require('express');
const { optionalAuth } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimit');
const { answerQuestion } = require('../ai');
const { cleanStr } = require('../validate');

function aiRoutes(db) {
  const router = express.Router();

  /* v2.4.2 — GET /api/ai/status: key health check WITHOUT ever showing
     a key value. Anyone can open this URL to see which provider key is
     broken: set or missing, its length, whether it has a space inside
     (a pasted key with a space in the middle is always rejected), and
     whether it starts with the right prefix (Groq gsk_, Gemini AIza).
     No key value, prefix characters or full key ever leaves the server. */
  router.get('/ai/status', (req, res) => {
    function shape(raw, prefix) {
      const key = (raw || '').trim();
      return {
        set: key.length > 0,
        length: key.length,
        hasSpaceInside: /\s/.test(key),
        startsWithPrefix: prefix ? key.indexOf(prefix) === 0 : false,
      };
    }
    return res.json({
      ok: true,
      groq: shape(process.env.GROQ_API_KEY, 'gsk_'),
      gemini: shape(process.env.GEMINI_API_KEY, 'AIza'),
    });
  });

  router.post('/ai', aiLimiter, optionalAuth, async (req, res) => {
    const question = cleanStr(req.body && req.body.question, 4000);
    if (!question) return res.status(400).json({ ok: false, error: 'A question is required.' });
    // Optional conversation history: last 6 exchanges, each { role, content }.
    const history = Array.isArray(req.body && req.body.history)
      ? req.body.history.slice(-6).map((h) => ({
          role: h && h.role === 'assistant' ? 'assistant' : 'user',
          content: cleanStr(h && h.content, 2000),
        })).filter((h) => h.content)
      : [];
    const ip = req.ip || req.socket.remoteAddress || 'unknown';
    const ownerKey = req.user ? 'user:' + req.user.id : 'ip:' + ip;
    try {
      const result = await answerQuestion(db, question, ownerKey, history);
      return res.json({ ok: true, answer: result.answer, source: result.source, ...(result.note ? { note: result.note } : {}) });
    } catch (err) {
      console.error('[ai] unexpected error:', err.message);
      return res.status(500).json({ ok: false, error: 'The AI mentor is unavailable right now. Please try again.' });
    }
  });

  return router;
}

module.exports = { aiRoutes };
