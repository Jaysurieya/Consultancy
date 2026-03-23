const express = require('express');
const router = express.Router();
const { getMyProfile, updateMyProfile, getMyPurchases } = require('../controllers/user.controller');
const firebaseAuth = require('../middleware/firebaseAuth');

// All routes below are protected by Firebase auth
router.use(firebaseAuth);

// @route   GET /api/users/me
// @desc    Get current user's profile
router.get('/me', getMyProfile);

// @route   PUT /api/users/me
// @desc    Update current user's profile
router.put('/me', updateMyProfile);

// @route   GET /api/users/me/purchases
// @desc    Get current user's purchase history
router.get('/me/purchases', getMyPurchases);

module.exports = router;
