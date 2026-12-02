// src/routes/public.js — public site config (v2.5.0).
// GET /api/ads-config: the ad network settings the frontend needs to
// show real ads. Values come from env vars only — nothing secret here:
// a publisher ID and an ad slot ID are public (they appear in the page
// HTML of every site that runs AdSense). When nothing is configured
// the frontend keeps its honest placeholder, exactly as before.
// No auth: the values are public. The route is read on every page
// load, so it does no database work and returns in microseconds.
'use strict';

const express = require('express');

function publicRoutes() {
  const router = express.Router();

  router.get('/ads-config', (req, res) => {
    const provider = (process.env.ACM_ADS_PROVIDER || '').trim().toLowerCase();
    const client = (process.env.ACM_ADS_CLIENT || '').trim();
    const slot = (process.env.ACM_ADS_SLOT || '').trim();
    // Only a complete AdSense setup is returned. Anything less and
    // the frontend stays on its built-in config (placeholder).
    if (provider !== 'adsense' || !client || !slot) {
      return res.json({ ok: true, provider: null, client: '', slot: '', probeUrl: '' });
    }
    return res.json({
      ok: true,
      provider: 'adsense',
      client: client,
      slot: slot,
      probeUrl: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
    });
  });

  return router;
}

module.exports = { publicRoutes };
