// src/routes/pro.js — Pro payments via Razorpay (v2.0.0).
//   POST /api/pro/order        (auth) -> real Razorpay order, or
//                                     { ok:false, error:'payments_not_configured' }
//                                     when RAZORPAY_KEY_ID/SECRET are not set.
//                                     NEVER a fake order.
//   POST /api/pro/verify      (auth) -> HMAC-SHA256 signature check; on
//                                     success activates Pro for 30 days and
//                                     records the transaction in SQLite.
//   POST /api/pro/webhook             -> verifies the Razorpay webhook
//                                     signature (x-razorpay-signature) over
//                                     the RAW request body; handles
//                                     payment.captured (activates Pro,
//                                     records the transaction). Unknown
//                                     events are ignored honestly (200).
//   GET  /api/pro/transactions (auth) -> the user's transactions, newest first.
//
// Plan: Pro, Rs 89/month — amount 8900 paise, currency INR.
// Pro removes ads. Everything else (lessons, trainer, mock tests,
// exams, certificates) is free for everyone — no paywall.
// No user-key handling anywhere: the Razorpay keys come only from the
// server's environment variables.
'use strict';

const express = require('express');
const crypto = require('crypto');
const { requireAuth } = require('../middleware/auth');
const { cleanStr } = require('../validate');

const PRO_AMOUNT_PAISE = 8900;
const PRO_CURRENCY = 'INR';
const PRO_DAYS = 30;

function razorpayConfigured() {
  return !!(process.env.RAZORPAY_KEY_ID && process.env.RAZORPAY_KEY_SECRET);
}

function getRazorpay() {
  const Razorpay = require('razorpay');
  return new Razorpay({
    key_id: process.env.RAZORPAY_KEY_ID,
    key_secret: process.env.RAZORPAY_KEY_SECRET,
  });
}

function activatePro(db, userId, orderId, paymentId) {
  const proUntil = new Date(Date.now() + PRO_DAYS * 24 * 60 * 60 * 1000).toISOString();
  db.prepare('UPDATE users SET pro_until = ? WHERE id = ?').run(proUntil, userId);
  db.prepare(`INSERT INTO transactions (user_id, order_id, payment_id, amount, currency, status)
    VALUES (?, ?, ?, ?, ?, 'captured')`)
    .run(userId, orderId || null, paymentId || null, PRO_AMOUNT_PAISE, PRO_CURRENCY);
  return proUntil;
}

function proRoutes(db) {
  const router = express.Router();

  // POST /api/pro/order
  router.post('/pro/order', requireAuth, async (req, res) => {
    const plan = cleanStr(req.body && req.body.plan, 50) || 'pro';
    if (plan !== 'pro') return res.status(400).json({ ok: false, error: 'Unknown plan. The only plan is "pro".' });
    if (!razorpayConfigured()) {
      return res.json({ ok: false, error: 'payments_not_configured' });
    }
    try {
      const rz = getRazorpay();
      const order = await rz.orders.create({
        amount: PRO_AMOUNT_PAISE,
        currency: PRO_CURRENCY,
        receipt: 'acm_' + req.user.id + '_' + Date.now(),
        notes: { plan: 'pro', user_id: String(req.user.id) },
      });
      return res.json({ ok: true, orderId: order.id, amount: PRO_AMOUNT_PAISE, currency: PRO_CURRENCY, keyId: process.env.RAZORPAY_KEY_ID });
    } catch (err) {
      console.error('[pro] Razorpay order failed:', err && err.message ? err.message : err);
      return res.status(502).json({ ok: false, error: 'payment_provider_error' });
    }
  });

  // POST /api/pro/verify
  router.post('/pro/verify', requireAuth, (req, res) => {
    const orderId = cleanStr(req.body && req.body.orderId, 100);
    const paymentId = cleanStr(req.body && req.body.paymentId, 100);
    const signature = cleanStr(req.body && req.body.signature, 200);
    if (!orderId || !paymentId || !signature) {
      return res.status(400).json({ ok: false, error: 'orderId, paymentId and signature are required.' });
    }
    if (!razorpayConfigured()) {
      return res.json({ ok: false, error: 'payments_not_configured' });
    }
    const expected = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
      .update(orderId + '|' + paymentId)
      .digest('hex');
    let valid = false;
    try {
      valid = crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(signature, 'utf8'));
    } catch (e) { valid = false; }
    if (!valid) return res.status(400).json({ ok: false, error: 'invalid_signature' });
    const proUntil = activatePro(db, req.user.id, orderId, paymentId);
    return res.json({ ok: true, proUntil });
  });

  // GET /api/pro/transactions
  router.get('/pro/transactions', requireAuth, (req, res) => {
    const rows = db.prepare(
      'SELECT id, order_id AS orderId, payment_id AS paymentId, amount, currency, status, created_at AS date FROM transactions WHERE user_id = ? ORDER BY created_at DESC, id DESC'
    ).all(req.user.id);
    return res.json({ ok: true, transactions: rows });
  });

  return router;
}

// Webhook handler (v2.0.0). Mounted in server.js BEFORE express.json,
// with express.raw, because Razorpay signs the RAW request body.
// `req.rawBody` must be a Buffer of the raw body.
function handleProWebhook(db, req, res) {
  const signature = req.headers['x-razorpay-signature'] || '';
  if (!razorpayConfigured() || !signature) {
    return res.status(400).json({ ok: false, error: 'webhook signature missing or payments not configured' });
  }
  const raw = req.rawBody ? req.rawBody.toString('utf8') : '';
  const expected = crypto
    .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET)
    .update(raw)
    .digest('hex');
  let valid = false;
  try {
    valid = crypto.timingSafeEqual(Buffer.from(expected, 'utf8'), Buffer.from(signature, 'utf8'));
  } catch (e) { valid = false; }
  if (!valid) return res.status(400).json({ ok: false, error: 'invalid_signature' });

  let event = {};
  try { event = JSON.parse(raw); } catch (e) { event = {}; }
  if (event.event === 'payment.captured' && event.payload && event.payload.payment
    && event.payload.payment.entity) {
    const payment = event.payload.payment.entity;
    const userId = payment.notes && payment.notes.user_id ? Number(payment.notes.user_id) : null;
    if (userId) {
      const user = db.prepare('SELECT id FROM users WHERE id = ?').get(userId);
      if (user) {
        activatePro(db, userId, payment.order_id || null, payment.id || null);
        return res.json({ ok: true });
      }
    }
    // Payment captured but no matching user in notes: acknowledge the
    // webhook honestly without activating anything.
    console.log('[pro] webhook payment.captured with no matching user; ignored.');
    return res.json({ ok: true, ignored: true });
  }
  // Unknown events are ignored honestly — acknowledged, nothing done.
  return res.json({ ok: true, ignored: true });
}

module.exports = { proRoutes, handleProWebhook, PRO_AMOUNT_PAISE };
