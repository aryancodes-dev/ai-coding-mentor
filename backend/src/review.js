// src/review.js — certificate exam review worker (v2.0.0).
// Runs every 60 seconds (setInterval in server.js) and on demand via
// POST /api/admin/review-now. It processes attempts whose reviewDue has
// passed and whose status is still 'under_review'.
//
// Automated checks (any failure => status 'failed' with a reason):
//   - tab switches >= 3
//   - paste or copy events > 0
//   - blur events >= 10 ("blur count high")
//   - answers too fast: total exam time / question count < 5 seconds per
//     question (an approximation from start/submit timestamps — the
//     frontend does not send per-question timings, so this is the
//     honest server-side measure available)
//   - answer-pattern anomaly: every submitted answer is the same option
//   - device/IP mismatch: the IP that submitted differs from the IP
//     that started the attempt
// If no check fails and score >= pass mark (Basic 90%, Hard 95%) the
// attempt passes: a certificate record (AICM-YYYY-NNNN, sequential per year,
// e.g. AICM-2026-0001 — matches Aryan's sample certificate) is issued.
// If the score is below the pass mark the attempt fails with reason
// 'score below pass mark'. In every decided case the beautiful HTML
// result email is sent via the mailer (or honestly logged as unsent
// when SMTP is not configured — never claimed as sent when it was not).
'use strict';

const { PASS_MARKS } = require('./data/exam-bank');
const { sendResultEmail } = require('./mailer');

function reviewDelayMs() {
  const v = Number(process.env.ACM_REVIEW_DELAY_MS || 7200000);
  return Number.isFinite(v) && v >= 0 ? v : 7200000;
}

// Sequential per year: AICM-2026-0001, AICM-2026-0002, ... (matches Aryan's
// sample certificate). Counts certificates already issued this year.
function makeCertificateId(db) {
  const year = new Date().getFullYear();
  const prefix = 'AICM-' + year + '-';
  let n = 0;
  if (db) {
    const row = db.prepare('SELECT COUNT(*) AS n FROM certificates WHERE id LIKE ?').get(prefix + '%');
    n = row ? row.n : 0;
  }
  return prefix + String(n + 1).padStart(4, '0');
}

function eventCounts(db, attemptId) {
  const rows = db.prepare(
    'SELECT type, COUNT(*) AS n FROM exam_events WHERE attempt_id = ? GROUP BY type'
  ).all(attemptId);
  const counts = {};
  for (const r of rows) counts[r.type] = r.n;
  return counts;
}

// Pure decision logic, kept separate so tests can reason about it.
function decide(attempt, counts, answers) {
  const tabSwitches = counts['tab-switch'] || 0;
  const pasteCopy = (counts.paste || 0) + (counts.copy || 0);
  const blurs = counts.blur || 0;
  if (tabSwitches >= 3) return { passed: false, reason: 'Too many tab switches during the exam (' + tabSwitches + ').' };
  if (pasteCopy > 0) return { passed: false, reason: 'Copy/paste was detected during the exam.' };
  if (blurs >= 10) return { passed: false, reason: 'The exam window lost focus too many times (' + blurs + ' times).' };
  if (attempt.ip && attempt.submit_ip && attempt.ip !== attempt.submit_ip) {
    return { passed: false, reason: 'The exam was submitted from a different network address than it was started from.' };
  }
  if (attempt.started_at && attempt.submitted_at && attempt.total) {
    const secondsPerQuestion = (attempt.submitted_at - attempt.started_at) / 1000 / attempt.total;
    if (secondsPerQuestion < 5) {
      return { passed: false, reason: 'Answers were submitted too quickly to have been worked through (' + secondsPerQuestion.toFixed(1) + 's per question).' };
    }
  }
  const values = Array.isArray(answers) ? answers : Object.values(answers || {});
  if (values.length >= 5 && new Set(values).size === 1) {
    return { passed: false, reason: 'All answers used the same option, which is not a credible exam pattern.' };
  }
  const passMark = PASS_MARKS[attempt.tier] || 0.9;
  const score = attempt.score || 0;
  const total = attempt.total || 0;
  if (total > 0 && score / total >= passMark) return { passed: true, reason: '' };
  return { passed: false, reason: 'score below pass mark' };
}

function processDueReviews(db) {
  const now = Date.now();
  const due = db.prepare(
    "SELECT * FROM exam_attempts WHERE status = 'under_review' AND review_due IS NOT NULL AND review_due <= ? ORDER BY review_due ASC"
  ).all(now);
  const results = [];
  for (const attempt of due) {
    try {
      const counts = eventCounts(db, attempt.id);
      let answers = {};
      try { answers = JSON.parse(attempt.answers_json || '{}'); } catch (e) { answers = {}; }
      const decision = decide(attempt, counts, answers);
      let certificateId = null;
      if (decision.passed) {
        certificateId = makeCertificateId(db);
        const user = db.prepare('SELECT name, email FROM users WHERE id = ?').get(attempt.user_id);
        db.prepare(`INSERT INTO certificates (id, user_id, name, path, tier, score, total, attempt_id)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
          .run(certificateId, attempt.user_id, (user && user.name) || '', attempt.path, attempt.tier,
            attempt.score || 0, attempt.total || 0, attempt.id);
      }
      db.prepare(`UPDATE exam_attempts SET status = ?, reason = ?, certificate_id = ?, reviewed_at = ?
        WHERE id = ?`).run(decision.passed ? 'passed' : 'failed', decision.reason || '', certificateId, now, attempt.id);
      // Result email (best effort; mailer reports honestly if SMTP is off).
      const user = db.prepare('SELECT name, email FROM users WHERE id = ?').get(attempt.user_id);
      if (user && user.email) {
        sendResultEmail(user.email, {
          name: user.name || '', path: attempt.path, tier: attempt.tier,
          score: attempt.score || 0, total: attempt.total || 0,
          passed: decision.passed, reason: decision.reason || '',
          certificateId,
        }).catch((err) => console.error('[review] result email failed:', err.message));
      }
      results.push({ attemptId: attempt.id, status: decision.passed ? 'passed' : 'failed', reason: decision.reason || '' });
    } catch (err) {
      console.error('[review] failed to review attempt ' + attempt.id + ':', err.message);
    }
  }
  return results;
}

module.exports = { processDueReviews, decide, reviewDelayMs, makeCertificateId };
