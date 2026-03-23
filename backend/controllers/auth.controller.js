const User = require('../models/user.model');
const jwt = require('jsonwebtoken');

// Generate JWT for local users & admins
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'fallback_secret', {
    expiresIn: '30d',
  });
};

// @desc    Register a new user with email & password (direct MongoDB, NO Firebase)
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { email, password, firstName, lastName } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    // Check if user already exists
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(400).json({ message: 'User with this email already exists' });
    }

    const user = await User.create({
      email: email.toLowerCase(),
      password, // Will be hashed by the pre-save hook in the model
      firstName: firstName || '',
      lastName: lastName || '',
      role: 'user',
    });

    res.status(201).json({
      _id: user._id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      token: generateToken(user._id),
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ message: 'Server Error during registration' });
  }
};

// @desc    Login user with email & password (direct MongoDB, NO Firebase)
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const user = await User.findOne({ email: email.toLowerCase() });

    if (user && (await user.matchPassword(password))) {
      res.status(200).json({
        _id: user._id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server Error during login' });
  }
};

// @desc    Sync Google/Firebase user — creates or links a DB user record
// @route   POST /api/auth/sync
// @access  Protected (requires valid Firebase ID token)
const syncFirebaseUser = async (req, res) => {
  // req.firebaseUser is set by the firebaseAuth middleware (verified token)
  const { uid, email } = req.firebaseUser;
  const { firstName, lastName } = req.body;

  try {
    // 1. Try to find by firebaseUid first
    let user = await User.findOne({ firebaseUid: uid });

    if (user) {
      let updated = false;
      if (firstName && !user.firstName) {
        user.firstName = firstName;
        updated = true;
      }
      if (lastName && !user.lastName) {
        user.lastName = lastName;
        updated = true;
      }
      if (updated) await user.save();

      return res.status(200).json({
        _id: user._id,
        firebaseUid: user.firebaseUid,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      });
    }

    // 2. Check if a user exists with the same email — link them
    user = await User.findOne({ email: email.toLowerCase() });

    if (user) {
      user.firebaseUid = uid;
      if (firstName && !user.firstName) user.firstName = firstName;
      if (lastName && !user.lastName) user.lastName = lastName;
      await user.save();

      return res.status(200).json({
        _id: user._id,
        firebaseUid: user.firebaseUid,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role,
      });
    }

    // 3. Completely new user from Google sign-in
    user = await User.create({
      firebaseUid: uid,
      email: email.toLowerCase(),
      firstName: firstName || '',
      lastName: lastName || '',
      role: 'user',
    });

    res.status(201).json({
      _id: user._id,
      firebaseUid: user.firebaseUid,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
    });
  } catch (error) {
    console.error('Firebase sync error:', error);
    res.status(500).json({ message: 'Server Error during Firebase sync' });
  }
};

// @desc    Admin Local Login
// @route   POST /api/auth/admin-login
// @access  Public
const adminLogin = async (req, res) => {
  const { email, password } = req.body;

  try {
    const user = await User.findOne({ email });

    if (user && user.role === 'admin' && (await user.matchPassword(password))) {
      res.json({
        _id: user._id,
        email: user.email,
        role: user.role,
        token: generateToken(user._id),
      });
    } else {
      res.status(401).json({ message: 'Invalid email or password, or unauthorized role' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server Error during Admin login' });
  }
};

module.exports = {
  registerUser,
  loginUser,
  syncFirebaseUser,
  adminLogin,
};
