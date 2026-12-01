// src/ai.js — server-side AI mentor (v2.0.0).
// The backend calls Groq first, then Gemini, using ONLY the server's own
// API keys from environment variables (GROQ_API_KEY / GEMINI_API_KEY).
// Users NEVER provide keys — there is no user-key handling anywhere.
// Daily limit: 20 live questions per user (authed user id) or per IP
// for guests, tracked in SQLite (ai_usage). When no server key is set,
// the limit is hit, or both providers fail, the answer comes from a
// small built-in offline fallback: generic helpful guidance plus a
// pointer to the site's own lessons. It NEVER invents a fake live
// answer, and no key is ever exposed in a response. Provider errors
// are logged server-side only.
'use strict';

const DAILY_LIVE_LIMIT = 20;

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function getLiveCount(db, ownerKey) {
  const row = db.prepare('SELECT count FROM ai_usage WHERE owner_key = ? AND day = ?')
    .get(ownerKey, todayStr());
  return row ? row.count : 0;
}

function bumpLiveCount(db, ownerKey) {
  db.prepare(`INSERT INTO ai_usage (owner_key, day, count) VALUES (?, ?, 1)
    ON CONFLICT(owner_key, day) DO UPDATE SET count = count + 1`)
    .run(ownerKey, todayStr());
}

// --- Offline fallback: honest, generic, and points at the real lessons. ---
const LESSON_HINTS = [
  { re: /\bpython\b/i, path: 'Python', lesson: 'the Python path — start with Variables and Assignment' },
  { re: /\b(c\+\+|cpp)\b/i, path: 'C++', lesson: 'the C++ path' },
  { re: /\bjava\b/i, path: 'Java', lesson: 'the Java path' },
  { re: /\bjavascript\b|\bjs\b/i, path: 'JavaScript', lesson: 'the JavaScript path' },
  { re: /\bdsa\b|data structure|algorithm/i, path: 'DSA', lesson: 'the DSA path' },
  { re: /\bsql\b|database/i, path: 'SQL', lesson: 'the SQL path' },
  { re: /\bhtml\b|\bcss\b|\bweb\b/i, path: 'Web Development', lesson: 'the Web Development path' },
  { re: /^\s*c\b|[^a-z]c\b/i, path: 'C', lesson: 'the C path' },
];

function offlineAnswer(question) {
  const q = String(question || '');
  const hint = LESSON_HINTS.find((h) => h.re.test(q));
  const lines = [
    'I am answering from the built-in offline guide right now, because the live AI mentor is not available at the moment.',
  ];
  if (hint) {
    lines.push('For this topic, work through ' + hint.lesson + ' in the app — each lesson explains the concept with a real runnable example, then checks you with a question.');
  } else {
    lines.push('Try the learning paths in the app: each lesson explains one concept with a real runnable example, and the Predict-the-Output trainer lets you practise the same idea.');
  }
  lines.push('A good way to learn any coding question: (1) say in one line what the code should do, (2) trace it by hand with a small example, (3) run it in the playground and compare, (4) change one thing and run it again.');
  lines.push('If you want a deeper explanation, ask again later when the live mentor is back — or ask the same question in the community section.');
  return lines.join('\n\n');
}

function offlineNote(reason) {
  if (reason === 'limit') return 'Daily live limit reached (20 live questions per day). This is an offline answer from the built-in guide.';
  if (reason === 'no-key') return 'Live AI is not configured on the server yet. This is an offline answer from the built-in guide.';
  return 'The live AI providers could not be reached. This is an offline answer from the built-in guide.';
}

// --- Live providers (server keys only, never logged, never returned). ---
async function fetchWithTimeout(url, options, ms) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), ms || 30000);
  try {
    return await fetch(url, { ...options, signal: ctrl.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function askGroq(question) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const res = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      messages: [
        { role: 'system', content: 'You are the AI Coding Mentor, a friendly coding tutor for a beginner learning Python, C, C++, Java, JavaScript, DSA, SQL and web development. Explain clearly and simply, with short runnable examples when useful. Keep answers focused and practical.' },
        { role: 'user', content: question },
      ],
      temperature: 0.7,
      max_tokens: 1200,
    }),
  }, 30000);
  if (!res.ok) throw new Error('Groq HTTP ' + res.status);
  const data = await res.json();
  const text = data && data.choices && data.choices[0] && data.choices[0].message
    ? String(data.choices[0].message.content || '').trim() : '';
  if (!text) throw new Error('Groq returned an empty answer');
  return text;
}

async function askGemini(question) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const res = await fetchWithTimeout(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(key),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: 'You are the AI Coding Mentor, a friendly coding tutor for a beginner learning Python, C, C++, Java, JavaScript, DSA, SQL and web development. Explain clearly and simply, with short runnable examples when useful. Keep answers focused and practical.\n\nQuestion: ' + question }] }],
        generationConfig: { temperature: 0.7, maxOutputTokens: 1200 },
      }),
    }, 30000);
  if (!res.ok) throw new Error('Gemini HTTP ' + res.status);
  const data = await res.json();
  const parts = data && data.candidates && data.candidates[0] && data.candidates[0].content
    ? data.candidates[0].content.parts : null;
  const text = parts ? parts.map((p) => p.text || '').join('').trim() : '';
  if (!text) throw new Error('Gemini returned an empty answer');
  return text;
}

// Main entry: returns { answer, source: 'live'|'offline', note? }.
// `ownerKey` is 'user:<id>' for logged-in users, 'ip:<address>' for guests.
async function answerQuestion(db, question, ownerKey) {
  const hasKey = !!(process.env.GROQ_API_KEY || process.env.GEMINI_API_KEY);
  if (!hasKey) {
    return { answer: offlineAnswer(question), source: 'offline', note: offlineNote('no-key') };
  }
  if (getLiveCount(db, ownerKey) >= DAILY_LIVE_LIMIT) {
    return { answer: offlineAnswer(question), source: 'offline', note: offlineNote('limit') };
  }
  bumpLiveCount(db, ownerKey);
  const providers = [
    ['Groq', askGroq],
    ['Gemini', askGemini],
  ];
  for (const [name, fn] of providers) {
    try {
      const text = await fn(question);
      if (text) return { answer: text, source: 'live' };
    } catch (err) {
      // Log server-side only — the client never sees provider errors or keys.
      console.error('[ai] ' + name + ' failed:', err && err.message ? err.message : err);
    }
  }
  return { answer: offlineAnswer(question), source: 'offline', note: offlineNote('failed') };
}

module.exports = { answerQuestion, offlineAnswer, DAILY_LIVE_LIMIT };
