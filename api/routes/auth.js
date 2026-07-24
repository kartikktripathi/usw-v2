const express = require('express');
const router = express.Router();
require('dotenv').config();

const ADMIN_TOKEN = process.env.ADMIN_TOKEN;
const ADMIN_USERNAME = process.env.ADMIN_USERNAME;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

router.post('/login', (req, res) => {
  const { username, password } = req.body;
  
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    return res.json({ token: ADMIN_TOKEN });
  }
  
  return res.status(401).json({ error: 'Invalid username or password' });
});

module.exports = router;
