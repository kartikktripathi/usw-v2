require('dotenv').config();

// Admin static token
const ADMIN_TOKEN = process.env.ADMIN_TOKEN;

module.exports = function authMiddleware(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];
  if (token !== ADMIN_TOKEN) {
    return res.status(403).json({ error: 'Invalid or expired token.' });
  }

  next();
};
