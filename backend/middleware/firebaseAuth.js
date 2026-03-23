const admin = require('../config/firebase-admin');

/**
 * Middleware to verify Firebase ID tokens.
 * Extracts the token from the Authorization header (Bearer <token>),
 * verifies it using Firebase Admin SDK, and attaches the decoded
 * user info (uid, email, etc.) to req.firebaseUser.
 */
const firebaseAuth = async (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided' });
  }

  const idToken = authHeader.split('Bearer ')[1];

  try {
    const decodedToken = await admin.auth().verifyIdToken(idToken);
    req.firebaseUser = decodedToken; // { uid, email, name, ... }
    next();
  } catch (error) {
    console.error('Firebase token verification failed:', error.message);
    return res.status(401).json({ message: 'Unauthorized: Invalid or expired token' });
  }
};

module.exports = firebaseAuth;
