const express = require('express');
const router = express.Router();
require('dotenv').config();
const { safeEqual, signToken } = require('../lib/authToken');

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

// In-memory rate limiter for failed login attempts (per IP)
const RATE_WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILED_ATTEMPTS = 5;
const failedAttempts = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function getRateLimitStatus(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now - entry.windowStart >= RATE_WINDOW_MS) {
    if (entry) failedAttempts.delete(ip);
    return { blocked: false, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_FAILED_ATTEMPTS) {
    const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - entry.windowStart)) / 1000);
    return { blocked: true, retryAfterSec };
  }
  return { blocked: false, retryAfterSec: 0 };
}

function recordFailedAttempt(ip) {
  const now = Date.now();
  const entry = failedAttempts.get(ip);
  if (!entry || now - entry.windowStart >= RATE_WINDOW_MS) {
    failedAttempts.set(ip, { count: 1, windowStart: now });
  } else {
    entry.count += 1;
  }
}

router.post('/login', (req, res) => {
  if (!ADMIN_TOKEN || !ADMIN_USERNAME || !ADMIN_PASSWORD) {
    return res.status(500).json({ error: 'Admin authentication is not configured.' });
  }

  const ip = getClientIp(req);
  const { blocked, retryAfterSec } = getRateLimitStatus(ip);
  if (blocked) {
    res.set('Retry-After', String(retryAfterSec));
    return res.status(429).json({
      error: `Too many failed login attempts. Try again in ${retryAfterSec}s.`
    });
  }

  const { username, password } = req.body || {};
  if (safeEqual(username, ADMIN_USERNAME) && safeEqual(password, ADMIN_PASSWORD)) {
    failedAttempts.delete(ip);
    return res.json({ token: signToken(ADMIN_TOKEN) });
  }

  recordFailedAttempt(ip);
  return res.status(401).json({ error: 'Invalid username or password' });
});

module.exports = router;
