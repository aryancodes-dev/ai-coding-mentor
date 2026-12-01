// scripts/test.js — smoke test for the AI Coding Mentor backend.
// Uses only node built-ins (http, assert). Starts the real server on a
// test port with an in-memory SQLite database, then checks:
//   1. GET /api/health returns ok + apps ['ai-coding-mentor']
//   2. POST /api/auth/register creates a user and returns a token
//   3. POST /api/auth/login works with the same credentials
//   4. GET /api/progress with the token returns {} before anything is saved
//   5. POST /api/progress saves, GET /api/progress returns it back
//   6. GET /api/leaderboard reflects the saved progress (real data only)
//   7. POST + GET /api/notes round-trip
//   8. POST /api/auth/request-otp without SMTP answers ok:false, never crashes
//   9. Wrong password login is rejected (401)
// Exits 0 on pass, 1 on fail.
'use strict';

// Env must be set BEFORE requiring server.js (it reads them at load time).
process.env.DB_PATH = ':memory:';
process.env.JWT_SECRET = 'test-secret-for-smoke-test-only';
process.env.NODE_ENV = 'test';
// No SMTP_* on purpose — request-otp must answer "Email not configured".

const http = require('http');
const assert = require('assert');
const { app } = require('../server');

function request(port, method, path, body, token) {
  return new Promise((resolve, reject) => {
    const data = body === undefined ? null : JSON.stringify(body);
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

async function run() {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const port = server.address().port;
  console.log('[test] server listening on 127.0.0.1:' + port + ' (in-memory DB)');

  try {
    // 1. Health
    let r = await request(port, 'GET', '/api/health');
    assert.strictEqual(r.status, 200, 'health status');
    assert.strictEqual(r.body.ok, true, 'health ok');
    assert.strictEqual(r.body.status, 'alive', 'health status field');
    assert.strictEqual(r.body.version, '2.0.0', 'health version');
    assert.deepStrictEqual(r.body.apps, ['ai-coding-mentor'], 'health apps');
    console.log('[test] PASS health');

    // 2. Register
    r = await request(port, 'POST', '/api/auth/register', {
      name: 'Test User', email: 'test@example.com', password: 'secret123',
    });
    assert.strictEqual(r.status, 201, 'register status, got ' + r.status + ' ' + r.raw);
    assert.ok(r.body.token, 'register returns token');
    assert.strictEqual(r.body.user.email, 'test@example.com', 'register user email');
    assert.strictEqual(r.body.user.name, 'Test User', 'register user name');
    const token = r.body.token;
    console.log('[test] PASS register');

    // 3. Login
    r = await request(port, 'POST', '/api/auth/login', {
      email: 'test@example.com', password: 'secret123',
    });
    assert.strictEqual(r.status, 200, 'login status');
    assert.ok(r.body.token, 'login returns token');
    assert.strictEqual(r.body.user.email, 'test@example.com', 'login user email');
    console.log('[test] PASS login');

    // 4. Progress starts empty
    r = await request(port, 'GET', '/api/progress', undefined, token);
    assert.strictEqual(r.status, 200, 'progress get status');
    assert.deepStrictEqual(r.body.progress, {}, 'progress empty at first');
    console.log('[test] PASS progress empty');

    // 5. Progress save + read back
    const progress = {
      paths: {
        python: { completed: true, lessons: [{ completed: true }, { completed: true }, { completed: false }] },
        c: { completed: false, lessons: [{ completed: true }] },
      },
    };
    r = await request(port, 'POST', '/api/progress', { progress }, token);
    assert.strictEqual(r.status, 200, 'progress post status');
    assert.strictEqual(r.body.ok, true, 'progress post ok');
    r = await request(port, 'GET', '/api/progress', undefined, token);
    assert.deepStrictEqual(r.body.progress, progress, 'progress round-trip');
    console.log('[test] PASS progress save/read');

    // 6. Leaderboard reflects real saved progress: 1 path done, 3 lessons done
    r = await request(port, 'GET', '/api/leaderboard');
    assert.strictEqual(r.status, 200, 'leaderboard status');
    assert.ok(Array.isArray(r.body.leaders), 'leaderboard is an array');
    assert.strictEqual(r.body.leaders.length, 1, 'leaderboard has the one user');
    assert.strictEqual(r.body.leaders[0].name, 'Test User', 'leaderboard name');
    assert.strictEqual(r.body.leaders[0].pathsDone, 1, 'leaderboard pathsDone');
    assert.strictEqual(r.body.leaders[0].lessonsDone, 3, 'leaderboard lessonsDone');
    console.log('[test] PASS leaderboard');

    // 7. Notes round-trip
    r = await request(port, 'POST', '/api/notes', { title: 'First note', body: 'Hello mentor' }, token);
    assert.strictEqual(r.status, 201, 'notes post status');
    assert.strictEqual(r.body.ok, true, 'notes post ok');
    assert.ok(typeof r.body.id === 'number', 'notes post returns id');
    r = await request(port, 'GET', '/api/notes', undefined, token);
    assert.strictEqual(r.status, 200, 'notes get status');
    assert.strictEqual(r.body.notes.length, 1, 'one note listed');
    assert.strictEqual(r.body.notes[0].title, 'First note', 'note title');
    console.log('[test] PASS notes');

    // 8. request-otp without SMTP: ok:false, 'Email not configured', no crash
    r = await request(port, 'POST', '/api/auth/request-otp', { email: 'test@example.com' });
    assert.strictEqual(r.status, 200, 'request-otp status');
    assert.strictEqual(r.body.ok, false, 'request-otp ok:false without SMTP');
    assert.strictEqual(r.body.message, 'Email not configured', 'request-otp message');
    assert.ok(!('otp' in r.body) && !JSON.stringify(r.body).match(/\b\d{6}\b/), 'no OTP leaked in response');
    console.log('[test] PASS request-otp (no SMTP)');

    // 9. Wrong password rejected; progress without token rejected
    r = await request(port, 'POST', '/api/auth/login', {
      email: 'test@example.com', password: 'wrong-password',
    });
    assert.strictEqual(r.status, 401, 'wrong password is 401');
    r = await request(port, 'GET', '/api/progress');
    assert.strictEqual(r.status, 401, 'progress without token is 401');
    console.log('[test] PASS auth failures');

    console.log('[test] ALL SMOKE TESTS PASSED');
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

run().catch((err) => {
  console.error('[test] FAIL:', err && err.message ? err.message : err);
  process.exit(1);
});
