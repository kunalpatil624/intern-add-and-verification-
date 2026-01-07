const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (verify token and get admin info)
router.get('/me', getMe);

module.exports = router;
