require('dotenv').config();
const { verifyToken } = require('../lib/authToken');

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

module.exports = function authMiddleware(req, res, next) {
  if (!ADMIN_TOKEN) {
    return res.status(500).json({ error: 'Admin authentication is not configured.' });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.slice(7).trim();
  const payload = verifyToken(token, ADMIN_TOKEN);
  if (!payload) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }

  req.admin = payload;
  next();
};
