// src/db.js — SQLite database via better-sqlite3 (synchronous API).
// One database file. Every per-user table has a user_id column and every
// query is scoped to the logged-in user, so a user can ONLY ever see
// their own rows. Prepared statements everywhere; WAL mode for safety.
const fs = require('fs');
const path = require('path');
const Database = require('better-sqlite3');

const DB_PATH = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'app.db');

function initDb() {
  if (DB_PATH !== ':memory:') {
    fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  }
  const db = new Database(DB_PATH);
  db.pragma('journal_mode = WAL');
  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT DEFAULT '',
      email TEXT UNIQUE NOT NULL,
      password_hash TEXT,
      pro_until TEXT,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS otps (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      email TEXT NOT NULL,
      otp TEXT NOT NULL,
      expires_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS progress (
      user_id INTEGER PRIMARY KEY REFERENCES users(id),
      data TEXT NOT NULL DEFAULT '{}',
      updated_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      title TEXT NOT NULL,
      body TEXT DEFAULT '',
      created_at TEXT DEFAULT (datetime('now'))
    );
    -- v2.0.0: exam attempts, anti-cheat events, certificates, Pro payments, AI usage.
    CREATE TABLE IF NOT EXISTS exam_attempts (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      path TEXT NOT NULL,
      tier TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'under_review',
      questions TEXT NOT NULL DEFAULT '[]',
      score INTEGER,
      total INTEGER,
      reason TEXT,
      certificate_id TEXT,
      practice_gate TEXT NOT NULL DEFAULT 'client',
      ip TEXT,
      submit_ip TEXT,
      answers_json TEXT DEFAULT '{}',
      user_agent TEXT,
      started_at INTEGER NOT NULL,
      submitted_at INTEGER,
      review_due INTEGER,
      reviewed_at INTEGER
    );
    CREATE TABLE IF NOT EXISTS exam_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      attempt_id TEXT NOT NULL REFERENCES exam_attempts(id),
      user_id INTEGER NOT NULL REFERENCES users(id),
      type TEXT NOT NULL,
      detail TEXT DEFAULT '',
      created_at INTEGER NOT NULL
    );
    CREATE TABLE IF NOT EXISTS certificates (
      id TEXT PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id),
      name TEXT NOT NULL,
      path TEXT NOT NULL,
      tier TEXT NOT NULL,
      score INTEGER NOT NULL,
      total INTEGER NOT NULL,
      attempt_id TEXT,
      issued_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS transactions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL REFERENCES users(id),
      order_id TEXT,
      payment_id TEXT,
      amount INTEGER NOT NULL,
      currency TEXT NOT NULL DEFAULT 'INR',
      status TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );
    CREATE TABLE IF NOT EXISTS ai_usage (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      owner_key TEXT NOT NULL,
      day TEXT NOT NULL,
      count INTEGER NOT NULL DEFAULT 0,
      UNIQUE(owner_key, day)
    );
    CREATE INDEX IF NOT EXISTS idx_otps_email ON otps(email, otp);
    CREATE INDEX IF NOT EXISTS idx_notes_user ON notes(user_id);
    CREATE INDEX IF NOT EXISTS idx_attempts_user ON exam_attempts(user_id, status);
    CREATE INDEX IF NOT EXISTS idx_attempts_review ON exam_attempts(status, review_due);
    CREATE INDEX IF NOT EXISTS idx_events_attempt ON exam_events(attempt_id, type);
    CREATE INDEX IF NOT EXISTS idx_certs_user ON certificates(user_id);
    CREATE INDEX IF NOT EXISTS idx_tx_user ON transactions(user_id, created_at);
  `);
  // Migration for databases created by v1 (no pro_until column yet).
  try {
    const cols = db.prepare('PRAGMA table_info(users)').all().map((c) => c.name);
    if (!cols.includes('pro_until')) db.exec('ALTER TABLE users ADD COLUMN pro_until TEXT');
    const aCols = db.prepare('PRAGMA table_info(exam_attempts)').all().map((c) => c.name);
    if (!aCols.includes('submit_ip')) db.exec('ALTER TABLE exam_attempts ADD COLUMN submit_ip TEXT');
    if (!aCols.includes('answers_json')) db.exec("ALTER TABLE exam_attempts ADD COLUMN answers_json TEXT DEFAULT '{}'");
  } catch (e) { /* column already exists or fresh table — nothing to do */ }
  return db;
}

module.exports = { initDb, DB_PATH };
