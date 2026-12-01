// src/ai.js — server-side AI mentor (v2.1.0).
// The backend calls Groq first, then Gemini, using ONLY the server's own
// API keys from environment variables (GROQ_API_KEY / GEMINI_API_KEY).
// Users NEVER provide keys — there is no user-key handling anywhere.
// Daily limit: 20 live questions per user (authed user id) or per IP
// for guests, tracked in SQLite (ai_usage).
//
// v2.1 upgrades:
// - Groq tries two models in order (llama-3.3-70b-versatile, then the
//   faster llama-3.1-8b-instant) so one retired model cannot kill the chat.
// - The chat now remembers context: POST /api/ai accepts an optional
//   `history` array (last few { role, content } exchanges) and sends it
//   to the live provider, so follow-up questions work ("and in C?").
// - The offline fallback now answers from the real 28-topic mentor
//   knowledge base (src/data/mentor-kb.js, same content as the site's
//   data/mentor-kb.js) instead of only generic guidance — so even when
//   the live AI is down, learners get a real explanation for covered
//   topics. It NEVER invents a fake live answer, and no key is ever
//   exposed in a response. Provider errors are logged server-side only.
'use strict';

const DAILY_LIVE_LIMIT = 20;

// --- Mentor knowledge base (offline answers) -------------------------------
// Same 28 entries as the site's data/mentor-kb.js. Two copies exist on
// purpose: the site's own file (loaded first) and this backend copy
// (fallback) — whichever loads wins; if both are missing, the fallback
// below degrades to generic guidance, never a crash.
let MENTOR_KB = [];
for (const kbPath of ['../../data/mentor-kb.js', './data/mentor-kb.js']) {
  try {
    const kb = require(kbPath);
    if (Array.isArray(kb) && kb.length > 0) { MENTOR_KB = kb; break; }
  } catch (e) { /* try the next copy */ }
}
if (MENTOR_KB.length === 0) console.error('[ai] mentor KB not loaded from either copy.');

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

// --- History: keep only clean, recent exchanges ----------------------------
// Accepts the optional `history` array from POST /api/ai. Anything malformed
// is dropped silently — a bad history must never break the answer.
function cleanHistory(history) {
  if (!Array.isArray(history)) return [];
  const out = [];
  for (const item of history.slice(-6)) {
    if (!item || typeof item !== 'object') continue;
    const role = item.role === 'assistant' ? 'assistant' : 'user';
    const content = String(item.content || '').trim().slice(0, 2000);
    if (!content) continue;
    out.push({ role, content });
  }
  return out;
}

// --- Offline fallback: real KB answers first, generic guidance last. -------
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

// Score one KB entry against the question: exact keyword phrases weigh
// most, single shared words weigh less.
function scoreEntry(entry, qLower, qWords) {
  let score = 0;
  for (const kw of entry.keywords || []) {
    const k = String(kw).toLowerCase();
    if (!k) continue;
    if (qLower.indexOf(k) !== -1) score += 10;
    const kWords = k.split(/[^a-z]+/).filter((w) => w.length > 2);
    for (const w of kWords) {
      if (qWords.indexOf(w) !== -1) score += 2;
    }
  }
  return score;
}

function offlineAnswer(question) {
  const q = String(question || '');
  const qLower = q.toLowerCase();
  const qWords = qLower.split(/[^a-z]+/).filter((w) => w.length > 0);
  const ranked = MENTOR_KB.map((entry) => ({ entry, score: scoreEntry(entry, qLower, qWords) }))
    .sort((a, b) => b.score - a.score);
  const intro = 'I am answering from the built-in offline guide right now, because the live AI mentor is not available at the moment.';
  if (ranked.length > 0 && ranked[0].score > 0) {
    const best = ranked[0].entry;
    const text = best.en || best.hi || '';
    return intro + '\n\n' + best.title + '\n\n' + text +
      '\n\nAsk again later when the live mentor is back for a deeper explanation — or try the Predict-the-Output trainer on this topic.';
  }
  const hint = LESSON_HINTS.find((h) => h.re.test(q));
  const lines = [intro];
  if (hint) {
    lines.push('For this topic, work through ' + hint.lesson + ' in the app — each lesson explains the concept with a real runnable example, then checks you with a question.');
  } else {
    lines.push('Try the learning paths in the app: each lesson explains one concept with a real runnable example, and the Predict-the-Output trainer lets you practise the same idea.');
  }
  const suggestions = ranked.slice(0, 3).map((r) => r.entry.title).filter(Boolean);
  if (suggestions.length > 0) {
    lines.push('I can explain these right now — ask about one of them: ' + suggestions.join(', ') + '.');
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

const SYSTEM_PROMPT = 'You are the AI Coding Mentor, a friendly coding tutor for a beginner learning Python, C, C++, Java, JavaScript, DSA, SQL and web development. Explain clearly and simply, with short runnable examples when useful. Keep answers focused and practical. If the learner asks in Hinglish (Hindi written in Roman letters), answer in Hinglish; otherwise answer in the language they used.';

// Groq: try the big model first, then the fast backup model.
const GROQ_MODELS = ['llama-3.3-70b-versatile', 'llama-3.1-8b-instant'];

async function askGroq(question, history) {
  const key = process.env.GROQ_API_KEY;
  if (!key) return null;
  const messages = [{ role: 'system', content: SYSTEM_PROMPT }];
  for (const h of cleanHistory(history)) messages.push({ role: h.role, content: h.content });
  messages.push({ role: 'user', content: question });
  let lastErr = null;
  for (const model of GROQ_MODELS) {
    try {
      const res = await fetchWithTimeout('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
        body: JSON.stringify({
          model: model,
          messages: messages,
          temperature: 0.7,
          max_tokens: 1200,
        }),
      }, 30000);
      if (!res.ok) throw new Error('Groq HTTP ' + res.status + ' (' + model + ')');
      const data = await res.json();
      const text = data && data.choices && data.choices[0] && data.choices[0].message
        ? String(data.choices[0].message.content || '').trim() : '';
      if (!text) throw new Error('Groq returned an empty answer (' + model + ')');
      return text;
    } catch (err) {
      // Try the next model; the caller logs the final failure once.
      lastErr = err;
    }
  }
  throw lastErr || new Error('Groq failed on all models');
}

async function askGemini(question, history) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  const contents = [];
  for (const h of cleanHistory(history)) {
    contents.push({ role: h.role === 'assistant' ? 'model' : 'user', parts: [{ text: h.content }] });
  }
  contents.push({ parts: [{ text: SYSTEM_PROMPT + '\n\nQuestion: ' + question }] });
  const res = await fetchWithTimeout(
    'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=' + encodeURIComponent(key),
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: contents,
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
// `history` is the optional array of recent { role, content } exchanges.
async function answerQuestion(db, question, ownerKey, history) {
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
      const text = await fn(question, history);
      if (text) return { answer: text, source: 'live' };
    } catch (err) {
      // Log server-side only — the client never sees provider errors or keys.
      console.error('[ai] ' + name + ' failed:', err && err.message ? err.message : err);
    }
  }
  return { answer: offlineAnswer(question), source: 'offline', note: offlineNote('failed') };
}

module.exports = { answerQuestion, offlineAnswer, DAILY_LIVE_LIMIT };
