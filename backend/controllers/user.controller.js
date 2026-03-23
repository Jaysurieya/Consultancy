const User = require('../models/user.model');

// @desc    Get current user profile
// @route   GET /api/users/me
// @access  Protected (Firebase token required)
const getMyProfile = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.firebaseUser.uid }).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found. Please sign in again.' });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Update user profile (phone, address, etc.)
// @route   PUT /api/users/me
// @access  Protected (Firebase token required)
const updateMyProfile = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.firebaseUser.uid });

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const { firstName, lastName, phone, address } = req.body;

    if (firstName !== undefined) user.firstName = firstName;
    if (lastName !== undefined) user.lastName = lastName;
    if (phone !== undefined) user.phone = phone;
    if (address !== undefined) user.address = address;

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      firebaseUid: updatedUser.firebaseUid,
      email: updatedUser.email,
      firstName: updatedUser.firstName,
      lastName: updatedUser.lastName,
      phone: updatedUser.phone,
      address: updatedUser.address,
      role: updatedUser.role,
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Get user's purchase history
// @route   GET /api/users/me/purchases
// @access  Protected (Firebase token required)
const getMyPurchases = async (req, res) => {
  try {
    const user = await User.findOne({ firebaseUid: req.firebaseUser.uid }).select('purchaseHistory');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(user.purchaseHistory);
  } catch (error) {
    console.error('Get purchases error:', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getMyPurchases,
};
