// src/routes/data.js — per-user progress and notes, plus the leaderboard.
// Every progress/notes route is protected (JWT) and every query is scoped
// to the logged-in user (user_id = req.user.id), so a user only ever sees
// their own rows. No fake data is ever returned: empty tables return
// empty results, and leaderboard counts are computed from real stored
// progress JSON only.
//
//   GET /api/progress    — stored progress JSON, or {} when none saved
//   POST /api/progress   — upsert { progress }
//   GET /api/leaderboard — top users by completed paths/lessons (public)
//   GET /api/notes       — list own notes
//   POST /api/notes      — add a note { title, body }
const express = require('express');
const { requireAuth } = require('../middleware/auth');
const { cleanStr } = require('../validate');

function dataRoutes(db) {
  const router = express.Router();

  // Count completed paths and lessons from a stored progress object.
  // The frontend's progress JSON may use any of these shapes, so all of
  // them are counted (structural shape wins over plain number fields
  // when both are present, so nothing is double-counted):
  //   { paths: { python: { completed: true, lessons: [{completed:true}] } } }
  //   { paths: { python: true } }
  //   { completedPaths: [...], completedLessons: [...] }
  //   { pathsDone: n, lessonsDone: n }
  function countProgress(p) {
    if (!p || typeof p !== 'object') return { pathsDone: 0, lessonsDone: 0 };
    let pathsDone = 0;
    let lessonsDone = 0;

    const paths = p.paths;
    if (paths && typeof paths === 'object' && !Array.isArray(paths)) {
      for (const key of Object.keys(paths)) {
        const v = paths[key];
        if (v === true) { pathsDone += 1; continue; }
        if (v && typeof v === 'object') {
          if (v.completed === true || v.done === true || v.complete === true) pathsDone += 1;
          if (Array.isArray(v.lessons)) {
            for (const l of v.lessons) {
              if (l === true) lessonsDone += 1;
              else if (l && typeof l === 'object' && (l.completed === true || l.done === true)) lessonsDone += 1;
            }
          } else if (Array.isArray(v.completedLessons)) {
            lessonsDone += v.completedLessons.length;
          } else if (typeof v.lessonsDone === 'number') {
            lessonsDone += v.lessonsDone;
          }
        }
      }
    } else {
      if (typeof p.pathsDone === 'number') pathsDone = p.pathsDone;
      if (typeof p.lessonsDone === 'number') lessonsDone = p.lessonsDone;
    }

    if (Array.isArray(p.completedPaths)) pathsDone += p.completedPaths.length;
    if (Array.isArray(p.completedLessons)) lessonsDone += p.completedLessons.length;
    if (Array.isArray(p.lessons)) {
      for (const l of p.lessons) {
        if (l && typeof l === 'object' && (l.completed === true || l.done === true)) lessonsDone += 1;
      }
    }
    return { pathsDone, lessonsDone };
  }

  // ---------- Progress ----------
  router.get('/progress', requireAuth, (req, res) => {
    const row = db.prepare('SELECT data FROM progress WHERE user_id = ?').get(req.user.id);
    if (!row) return res.json({ progress: {} });
    try {
      return res.json({ progress: JSON.parse(row.data || '{}') });
    } catch (e) {
      return res.json({ progress: {} });
    }
  });

  router.post('/progress', requireAuth, (req, res) => {
    const { progress } = req.body || {};
    if (progress === undefined || progress === null || typeof progress !== 'object' || Array.isArray(progress)) {
      return res.status(400).json({ ok: false, error: 'progress must be an object.' });
    }
    let json;
    try {
      json = JSON.stringify(progress);
    } catch (e) {
      return res.status(400).json({ ok: false, error: 'progress could not be saved.' });
    }
    if (json.length > 1000000) {
      return res.status(413).json({ ok: false, error: 'Progress is too large (max 1 MB).' });
    }
    db.prepare(`INSERT INTO progress (user_id, data, updated_at) VALUES (?, ?, datetime('now'))
      ON CONFLICT(user_id) DO UPDATE SET data = excluded.data, updated_at = datetime('now')`)
      .run(req.user.id, json);
    return res.json({ ok: true });
  });

  // ---------- Leaderboard (public — real data only) ----------
  router.get('/leaderboard', (req, res) => {
    const rows = db.prepare(
      'SELECT users.name AS name, users.email AS email, progress.data AS data ' +
      'FROM users JOIN progress ON progress.user_id = users.id'
    ).all();
    const leaders = rows.map((r) => {
      let parsed = {};
      try { parsed = JSON.parse(r.data || '{}'); } catch (e) { parsed = {}; }
      const counts = countProgress(parsed);
      const name = (r.name || '').trim() || String(r.email).split('@')[0];
      return { name, pathsDone: counts.pathsDone, lessonsDone: counts.lessonsDone };
    });
    leaders.sort((a, b) => (b.pathsDone - a.pathsDone) || (b.lessonsDone - a.lessonsDone));
    return res.json({ leaders: leaders.slice(0, 10) });
  });

  // ---------- Notes ----------
  router.get('/notes', requireAuth, (req, res) => {
    const rows = db.prepare(
      'SELECT id, user_id, title, body, created_at FROM notes WHERE user_id = ? ORDER BY created_at DESC, id DESC'
    ).all(req.user.id);
    return res.json({ notes: rows });
  });

  router.post('/notes', requireAuth, (req, res) => {
    const { title, body } = req.body || {};
    if (!cleanStr(title, 200)) return res.status(400).json({ ok: false, error: 'Note title is required.' });
    if (body !== undefined && typeof body !== 'string') {
      return res.status(400).json({ ok: false, error: 'Note body must be text.' });
    }
    const info = db.prepare('INSERT INTO notes (user_id, title, body) VALUES (?, ?, ?)')
      .run(req.user.id, cleanStr(title, 200), (body || '').slice(0, 100000));
    return res.status(201).json({ ok: true, id: Number(info.lastInsertRowid) });
  });

  return router;
}

module.exports = { dataRoutes };
