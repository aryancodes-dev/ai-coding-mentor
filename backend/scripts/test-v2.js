// scripts/test-v2.js — smoke tests for the v2.1.0 backend additions.
// Uses only node built-ins (http, assert, crypto). Starts the real
// server on a test port with an in-memory SQLite database, then checks:
//   1. GET /api/health returns version 2.1.0
//   2. POST /api/ai with no server key answers offline (guest + authed),
//      never leaks a key, and never invents a fake live answer
//   3. Exam start returns questions WITHOUT the answer field; a second
//      start for the same path+tier is rejected (409); invalid path/tier
//      are rejected (400); start without auth is rejected (401)
//   4. Exam events log (tab-switch x2); an invalid event type is 400;
//      another user's attempt is 403 for events and results
//   5. Exam submit never returns a pass/fail (status under_review +
//      reviewUntil); the review worker (forced via admin review-now)
//      passes a correct attempt, issues a certificate, and
//      GET /api/exam/result reports passed with the certificate id
//   6. GET /api/cert/verify/:id returns valid:true for the real
//      certificate and valid:false for a made-up id
//   7. A wrong-but-varied attempt fails with 'score below pass mark';
//      an attempt with 3 tab switches fails on the anti-cheat check
//   8. POST /api/pro/order without Razorpay keys answers
//      payments_not_configured (never a fake order); /api/pro/verify
//      without keys answers the same
//   9. POST /api/pro/webhook with a wrong signature is rejected
//      (400 invalid_signature); with a correct signature and an
//      unknown event it is acknowledged and ignored (200)
//  10. Admin endpoints: 403 for a normal user, 200 with real counts
//      for the admin (ADMIN_EMAIL); /api/admin/attempts lists the
//      attempts with cheat flags
//  11. (v2.5.0) POST /api/cert/:id/name: owner only — 401 without auth,
//      403 for another user, 404 for a made-up id, 400 for a bad name;
//      after a rename, GET /api/cert/verify/:id shows the claimed name
//  12. (v2.5.0) GET /api/ads-config: unconfigured -> provider null;
//      with ACM_ADS_* env vars set -> the public AdSense ids
// The review delay is 100 ms here (ACM_REVIEW_DELAY_MS), so the
// review worker can run immediately. The tests read the server's own
// in-memory database to get the shuffled correct answers and to move
// started_at back in time (so the "too fast" anti-cheat check does not
// fire on a test that submits instantly) — that is test scaffolding,
// not something a client can do.
// Exits 0 on pass, 1 on fail.
'use strict';

// Env must be set BEFORE requiring server.js (it reads them at load time).
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret-for-smoke-test-only';
process.env.NODE_ENV = 'test';
process.env.ACM_REVIEW_DELAY_MS = '100';
process.env.ADMIN_EMAIL = 'admin@example.com';
// No GROQ_API_KEY / GEMINI_API_KEY / RAZORPAY_* on purpose:
// the AI endpoint must fall back to offline, and /api/pro/order must
// answer payments_not_configured.

const http = require('http');
const assert = require('assert');
const crypto = require('crypto');
const { app, db } = require('../server');

function request(port, method, path, body, token, extraHeaders, rawBody) {
  return new Promise((resolve, reject) => {
    const data = rawBody !== undefined ? rawBody : (body === undefined ? null : JSON.stringify(body));
    const req = http.request(
      {
        hostname: '127.0.0.1',
        port,
        path,
        method,
        headers: {
          'Content-Type': 'application/json',
          ...(data ? { 'Content-Length': Buffer.byteLength(data) } : {}),
          ...(token ? { Authorization: 'Bearer ' + token } : {}),
          ...(extraHeaders || {}),
        },
      },
      (res) => {
        let raw = '';
        res.on('data', (chunk) => { raw += chunk; });
        res.on('end', () => {
          let parsed = null;
          try { parsed = JSON.parse(raw); } catch (e) { /* leave null */ }
          resolve({ status: res.statusCode, body: parsed, raw });
        });
      }
    );
    req.on('error', reject);
    if (data) req.write(data);
    req.end();
  });
}

async function register(port, name, email) {
  const r = await request(port, 'POST', '/api/auth/register', { name, email, password: 'secret123' });
  assert.strictEqual(r.status, 201, 'register ' + email + ' got ' + r.status + ' ' + r.raw);
  return r.body.token;
}

function correctAnswers(attemptId) {
  const row = db.prepare('SELECT questions FROM exam_attempts WHERE id = ?').get(attemptId);
  const stored = JSON.parse(row.questions);
  const answers = {};
  for (const item of stored) answers[item.id] = item.answer;
  return answers;
}

function backdateStart(attemptId, minutesAgo) {
  db.prepare('UPDATE exam_attempts SET started_at = ? WHERE id = ?')
    .run(Date.now() - minutesAgo * 60 * 1000, attemptId);
}

async function run() {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;
  console.log('[test-v2] server listening on 127.0.0.1:' + port + ' (in-memory DB)');
  let passed = 0;
  const ok = (name) => { passed += 1; console.log('[test-v2] PASS ' + name); };

  try {
    // 1. Health v2.1.0
    let r = await request(port, 'GET', '/api/health');
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.version, '2.1.0');
    assert.deepStrictEqual(r.body.apps, ['ai-coding-mentor']);
    ok('health v2.1.0');

    const adminToken = await register(port, 'Admin User', 'admin@example.com');
    const token = await register(port, 'Test User', 'test@example.com');
    const token2 = await register(port, 'Second User', 'second@example.com');

    // 2. AI offline fallback (guest + authed), no key leaked
    r = await request(port, 'POST', '/api/ai', { question: 'How do I use a Python list?' });
    assert.strictEqual(r.status, 200, 'ai guest status ' + r.raw);
    assert.strictEqual(r.body.source, 'offline');
    assert.ok(typeof r.body.answer === 'string' && r.body.answer.length > 50, 'offline answer is real text');
    assert.ok(/offline/i.test(r.body.note || ''), 'offline note is honest');
    assert.ok(!/GROQ_API_KEY|GEMINI_API_KEY|sk-|AIza/i.test(JSON.stringify(r.body)), 'no key material in AI response');
    r = await request(port, 'POST', '/api/ai', { question: 'Explain a for loop in C.' }, token);
    assert.strictEqual(r.body.source, 'offline');
    r = await request(port, 'POST', '/api/ai', {});
    assert.strictEqual(r.status, 400, 'ai without a question is 400');
    ok('ai offline fallback (guest + authed)');

    // 3. Exam start: questions without answers; duplicates/invalid rejected
    r = await request(port, 'POST', '/api/exam/start', { path: 'python', tier: 'Basic' }, token);
    assert.strictEqual(r.status, 201, 'exam start status ' + r.raw);
    assert.ok(r.body.attemptId, 'start returns attemptId');
    assert.strictEqual(r.body.questions.length, 20, '20 questions for python Basic');
    for (const q of r.body.questions) {
      assert.ok(q.id && q.q && Array.isArray(q.options) && q.options.length === 4, 'question shape');
      assert.ok(!('answer' in q), 'answer index is NEVER sent to the client');
    }
    const attemptId = r.body.attemptId;
    r = await request(port, 'POST', '/api/exam/start', { path: 'python', tier: 'Basic' }, token);
    assert.strictEqual(r.status, 409, 'second active attempt is 409');
    r = await request(port, 'POST', '/api/exam/start', { path: 'cobol', tier: 'Basic' }, token);
    assert.strictEqual(r.status, 400, 'unknown path is 400');
    r = await request(port, 'POST', '/api/exam/start', { path: 'python', tier: 'Expert' }, token);
    assert.strictEqual(r.status, 400, 'unknown tier is 400');
    r = await request(port, 'POST', '/api/exam/start', { path: 'python', tier: 'Basic' });
    assert.strictEqual(r.status, 401, 'start without auth is 401');
    ok('exam start (no answers leaked, duplicate/invalid rejected)');

    // 4. Exam events
    r = await request(port, 'POST', '/api/exam/event', { attemptId, type: 'tab-switch', detail: 'left the tab' }, token);
    assert.strictEqual(r.status, 200, 'event tab-switch logged');
    r = await request(port, 'POST', '/api/exam/event', { attemptId, type: 'tab-switch' }, token);
    assert.strictEqual(r.status, 200, 'second tab-switch logged');
    r = await request(port, 'POST', '/api/exam/event', { attemptId, type: 'teleport' }, token);
    assert.strictEqual(r.status, 400, 'invalid event type is 400');
    r = await request(port, 'POST', '/api/exam/event', { attemptId, type: 'blur' }, token2);
    assert.strictEqual(r.status, 403, 'another user cannot log events on this attempt');
    ok('exam events');

    // 5. Submit correct answers -> under_review, then review-now -> passed + certificate
    backdateStart(attemptId, 10);
    r = await request(port, 'POST', '/api/exam/submit', { attemptId, answers: correctAnswers(attemptId) }, token);
    assert.strictEqual(r.status, 200, 'submit status ' + r.raw);
    assert.strictEqual(r.body.status, 'under_review', 'submit never returns pass/fail');
    assert.ok(r.body.reviewUntil, 'submit returns reviewUntil');
    assert.ok(!('passed' in r.body) && !('score' in r.body), 'no score/pass at submit time');
    // review delay is 100 ms; wait for it to pass, then force the worker.
    await new Promise((resolve) => setTimeout(resolve, 200));
    r = await request(port, 'POST', '/api/admin/review-now', {}, token);
    assert.strictEqual(r.status, 403, 'review-now is admin only');
    r = await request(port, 'POST', '/api/admin/review-now', {}, adminToken);
    assert.strictEqual(r.status, 200, 'admin review-now status ' + r.raw);
    assert.strictEqual(r.body.reviewed.length, 1, 'one attempt reviewed');
    assert.strictEqual(r.body.reviewed[0].status, 'passed', 'correct attempt passes review');
    r = await request(port, 'GET', '/api/exam/result/' + attemptId, undefined, token);
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.status, 'passed');
    assert.strictEqual(r.body.score, 20);
    assert.strictEqual(r.body.total, 20);
    assert.ok(r.body.certificateId && /^AICM-\d{4}-\d{4}$/.test(r.body.certificateId), 'certificate id format AICM-YYYY-NNNN');
    const certId = r.body.certificateId;
    r = await request(port, 'GET', '/api/exam/result/' + attemptId, undefined, token2);
    assert.strictEqual(r.status, 403, 'another user cannot read this result');
    ok('exam submit -> review-now -> passed + certificate');

    // 6. Certificate verification (public)
    r = await request(port, 'GET', '/api/cert/verify/' + certId);
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.valid, true);
    assert.strictEqual(r.body.name, 'Test User');
    assert.strictEqual(r.body.path, 'python');
    assert.strictEqual(r.body.tier, 'Basic');
    assert.ok(r.body.date, 'verify returns a date');
    r = await request(port, 'GET', '/api/cert/verify/AICM-2099-9999');
    assert.strictEqual(r.body.valid, false, 'made-up certificate id is invalid');
    ok('cert verify valid + invalid');

    // 6b. Claimed certificate name (v2.5.0): the owner can set the
    // printed name; anyone else cannot; verify then shows it.
    r = await request(port, 'POST', '/api/cert/' + certId + '/name', { name: 'Test Learner' });
    assert.strictEqual(r.status, 401, 'name change without auth is 401');
    r = await request(port, 'POST', '/api/cert/' + certId + '/name', { name: 'Test Learner' }, token2);
    assert.strictEqual(r.status, 403, 'another user cannot rename this certificate');
    r = await request(port, 'POST', '/api/cert/AICM-2099-9999/name', { name: 'Test Learner' }, token);
    assert.strictEqual(r.status, 404, 'made-up certificate id is 404');
    r = await request(port, 'POST', '/api/cert/' + certId + '/name', { name: 'X' }, token);
    assert.strictEqual(r.status, 400, 'a 1-character name is 400');
    r = await request(port, 'POST', '/api/cert/' + certId + '/name', { name: 'Test Learner' }, token);
    assert.strictEqual(r.status, 200, 'owner rename status ' + r.raw);
    assert.strictEqual(r.body.ok, true);
    assert.strictEqual(r.body.name, 'Test Learner');
    r = await request(port, 'GET', '/api/cert/verify/' + certId);
    assert.strictEqual(r.body.valid, true);
    assert.strictEqual(r.body.name, 'Test Learner', 'verify shows the claimed name');
    ok('cert claimed name (owner only, verify shows it)');

    // 7a. Wrong-but-varied answers -> failed, 'score below pass mark'
    r = await request(port, 'POST', '/api/exam/start', { path: 'python', tier: 'Hard' }, token);
    assert.strictEqual(r.status, 201);
    const hardId = r.body.attemptId;
    const correct = correctAnswers(hardId);
    const wrongVaried = {};
    for (const [id, ans] of Object.entries(correct)) wrongVaried[id] = (ans + 1) % 4;
    backdateStart(hardId, 10);
    r = await request(port, 'POST', '/api/exam/submit', { attemptId: hardId, answers: wrongVaried }, token);
    assert.strictEqual(r.body.status, 'under_review');
    await new Promise((resolve) => setTimeout(resolve, 200));
    r = await request(port, 'POST', '/api/admin/review-now', {}, adminToken);
    assert.strictEqual(r.body.reviewed.length, 1);
    assert.strictEqual(r.body.reviewed[0].status, 'failed');
    r = await request(port, 'GET', '/api/exam/result/' + hardId, undefined, token);
    assert.strictEqual(r.body.status, 'failed');
    assert.strictEqual(r.body.score, 0);
    assert.strictEqual(r.body.reason, 'score below pass mark');
    assert.strictEqual(r.body.certificateId, null);
    ok('exam below pass mark fails honestly');

    // 7b. Three tab switches -> anti-cheat failure even with correct answers
    r = await request(port, 'POST', '/api/exam/start', { path: 'c', tier: 'Basic' }, token);
    assert.strictEqual(r.status, 201);
    const cheatId = r.body.attemptId;
    for (let i = 0; i < 3; i++) {
      const er = await request(port, 'POST', '/api/exam/event', { attemptId: cheatId, type: 'tab-switch' }, token);
      assert.strictEqual(er.status, 200);
    }
    backdateStart(cheatId, 10);
    r = await request(port, 'POST', '/api/exam/submit', { attemptId: cheatId, answers: correctAnswers(cheatId) }, token);
    assert.strictEqual(r.body.status, 'under_review');
    await new Promise((resolve) => setTimeout(resolve, 200));
    r = await request(port, 'POST', '/api/admin/review-now', {}, adminToken);
    assert.strictEqual(r.body.reviewed.length, 1);
    assert.strictEqual(r.body.reviewed[0].status, 'failed');
    r = await request(port, 'GET', '/api/exam/result/' + cheatId, undefined, token);
    assert.strictEqual(r.body.status, 'failed');
    assert.ok(/tab switch/i.test(r.body.reason), 'cheat reason names tab switches: ' + r.body.reason);
    ok('exam anti-cheat (3 tab switches) fails');

    // 8. Pro order / verify without Razorpay keys — never a fake order
    r = await request(port, 'POST', '/api/pro/order', { plan: 'pro' }, token);
    assert.strictEqual(r.status, 200, 'pro order status ' + r.raw);
    assert.strictEqual(r.body.ok, false);
    assert.strictEqual(r.body.error, 'payments_not_configured');
    assert.ok(!('orderId' in r.body), 'no fake order id');
    r = await request(port, 'POST', '/api/pro/verify', { orderId: 'order_x', paymentId: 'pay_x', signature: 'sig' }, token);
    assert.strictEqual(r.body.ok, false);
    assert.strictEqual(r.body.error, 'payments_not_configured');
    r = await request(port, 'GET', '/api/pro/transactions', undefined, token);
    assert.strictEqual(r.status, 200);
    assert.deepStrictEqual(r.body.transactions, [], 'no transactions yet');
    ok('pro order/verify without keys (payments_not_configured)');

    // 9. Webhook signature checks (dummy keys set only for this test)
    process.env.RAZORPAY_KEY_ID = 'rzp_test_dummy';
    process.env.RAZORPAY_KEY_SECRET = 'dummysecret';
    const webhookBody = JSON.stringify({ event: 'something.unknown', payload: {} });
    r = await request(port, 'POST', '/api/pro/webhook', undefined, undefined,
      { 'x-razorpay-signature': 'wrong-signature' }, webhookBody);
    assert.strictEqual(r.status, 400, 'webhook with wrong signature is 400, got ' + r.status + ' ' + r.raw);
    assert.strictEqual(r.body.error, 'invalid_signature');
    const goodSig = crypto.createHmac('sha256', 'dummysecret').update(webhookBody).digest('hex');
    r = await request(port, 'POST', '/api/pro/webhook', undefined, undefined,
      { 'x-razorpay-signature': goodSig }, webhookBody);
    assert.strictEqual(r.status, 200, 'webhook with good signature is 200, got ' + r.status + ' ' + r.raw);
    assert.strictEqual(r.body.ignored, true, 'unknown webhook event is ignored honestly');
    ok('pro webhook signature (wrong rejected, unknown ignored)');

    // 10. Admin overview / attempts / certificates
    r = await request(port, 'GET', '/api/admin/overview', undefined, token);
    assert.strictEqual(r.status, 403, 'overview is admin only');
    r = await request(port, 'GET', '/api/admin/overview', undefined, adminToken);
    assert.strictEqual(r.status, 200, 'admin overview status ' + r.raw);
    assert.strictEqual(r.body.users, 3);
    assert.strictEqual(r.body.certificates, 1);
    assert.strictEqual(r.body.attemptsByStatus.passed, 1);
    assert.strictEqual(r.body.attemptsByStatus.failed, 2);
    assert.ok(!JSON.stringify(r.body).includes('password_hash'), 'no password hash in admin response');
    r = await request(port, 'GET', '/api/admin/attempts', undefined, adminToken);
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.attempts.length, 3);
    const cheatAttempt = r.body.attempts.find((a) => a.attemptId === cheatId);
    assert.ok(cheatAttempt && cheatAttempt.cheatFlags['tab-switch'] === 3, 'cheat flags listed for the attempt');
    r = await request(port, 'GET', '/api/admin/certificates', undefined, adminToken);
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.certificates.length, 1);
    assert.strictEqual(r.body.certificates[0].id, certId);
    ok('admin overview/attempts/certificates');

    // 11. Ads config (v2.5.0): unconfigured -> placeholder; configured
    // via env vars -> the public AdSense ids (never a secret).
    r = await request(port, 'GET', '/api/ads-config');
    assert.strictEqual(r.status, 200);
    assert.strictEqual(r.body.ok, true);
    assert.strictEqual(r.body.provider, null, 'no ads configured yet');
    process.env.ACM_ADS_PROVIDER = 'adsense';
    process.env.ACM_ADS_CLIENT = 'ca-pub-1234567890123456';
    process.env.ACM_ADS_SLOT = '1234567890';
    r = await request(port, 'GET', '/api/ads-config');
    assert.strictEqual(r.body.provider, 'adsense');
    assert.strictEqual(r.body.client, 'ca-pub-1234567890123456');
    assert.strictEqual(r.body.slot, '1234567890');
    assert.ok(r.body.probeUrl.indexOf('pagead2.googlesyndication.com') !== -1, 'probe url is the AdSense library');
    delete process.env.ACM_ADS_PROVIDER;
    delete process.env.ACM_ADS_CLIENT;
    delete process.env.ACM_ADS_SLOT;
    r = await request(port, 'GET', '/api/ads-config');
    assert.strictEqual(r.body.provider, null, 'config is off again after the env vars are removed');
    ok('ads config (unconfigured + configured via env)');

    console.log('[test-v2] ALL ' + passed + ' SMOKE TESTS PASSED');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error('[test-v2] FAIL:', err && err.message ? err.message : err);
  process.exit(1);
});
