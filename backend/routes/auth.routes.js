const express = require('express');
const router = express.Router();
const { registerUser, loginUser, syncFirebaseUser, adminLogin } = require('../controllers/auth.controller');
const firebaseAuth = require('../middleware/firebaseAuth');

// @route   POST /api/auth/register
// @desc    Register new user with email & password (direct MongoDB)
// @access  Public
router.post('/register', registerUser);

// @route   POST /api/auth/login
// @desc    Login user with email & password (direct MongoDB)
// @access  Public
router.post('/login', loginUser);

// @route   POST /api/auth/sync
// @desc    Sync Google/Firebase user to DB
// @access  Protected (requires valid Firebase ID token)
router.post('/sync', firebaseAuth, syncFirebaseUser);

// @route   POST /api/auth/admin-login
// @desc    Admin Local Login (bcrypt + JWT, no Firebase)
// @access  Public
router.post('/admin-login', adminLogin);

module.exports = router;
