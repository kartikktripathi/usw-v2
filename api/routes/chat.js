const express = require('express');
const router = express.Router();

const ALLOWED_MODEL = 'qwen/qwen3.8-27b';
const ALLOWED_ROLES = new Set(['system', 'user', 'assistant']);
const MAX_MESSAGES = 8;
const MAX_SYSTEM_CHARS = 16000;
const MAX_MESSAGE_CHARS = 2000;

// In-memory per-IP rate limiter: max 20 requests per minute
const RATE_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const requestLog = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}

function checkRateLimit(ip) {
  const now = Date.now();
  const entry = requestLog.get(ip);
  if (!entry || now - entry.windowStart >= RATE_WINDOW_MS) {
    requestLog.set(ip, { count: 1, windowStart: now });
    return { limited: false, retryAfterSec: 0 };
  }
  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    const retryAfterSec = Math.ceil((RATE_WINDOW_MS - (now - entry.windowStart)) / 1000);
    return { limited: true, retryAfterSec };
  }
  entry.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

function validateMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return { valid: false, error: `messages must be an array of 1 to ${MAX_MESSAGES} items.` };
  }

  const sanitized = [];
  for (let i = 0; i < messages.length; i++) {
    const msg = messages[i];
    if (!msg || typeof msg !== 'object') {
      return { valid: false, error: 'Each message must be an object.' };
    }
    const { role, content } = msg;
    if (!ALLOWED_ROLES.has(role)) {
      return { valid: false, error: 'Invalid message role.' };
    }
    if (role === 'system' && i !== 0) {
      return { valid: false, error: 'System message is only allowed at index 0.' };
    }
    if (typeof content !== 'string' || content.trim().length === 0) {
      return { valid: false, error: 'Message content must be a non-empty string.' };
    }
    const maxLen = role === 'system' ? MAX_SYSTEM_CHARS : MAX_MESSAGE_CHARS;
    if (content.length > maxLen) {
      return { valid: false, error: `Message content exceeds ${maxLen} characters.` };
    }
    sanitized.push({ role, content });
  }

  return { valid: true, messages: sanitized };
}

router.post('/', async (req, res) => {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: 'GROQ_API_KEY is not configured' });
  }

  const ip = getClientIp(req);
  const { limited, retryAfterSec } = checkRateLimit(ip);
  if (limited) {
    res.set('Retry-After', String(retryAfterSec));
    return res.status(429).json({
      error: `Rate limit exceeded. Please try again in ${retryAfterSec}s.`
    });
  }

  const validation = validateMessages(req.body?.messages);
  if (!validation.valid) {
    return res.status(400).json({ error: validation.error });
  }

  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: ALLOWED_MODEL,
        messages: validation.messages,
        temperature: 0.6,
        max_tokens: 1000,
      }),
    });

    const text = await response.text();
    try {
      const data = JSON.parse(text);
      return res.status(response.status).json(data);
    } catch {
      return res.status(response.status).send(text);
    }
  } catch (error) {
    console.error('Error proxying chat request to Groq:', error);
    return res.status(502).json({ error: 'Failed to reach Groq API' });
  }
});

module.exports = router;
