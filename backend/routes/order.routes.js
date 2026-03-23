const express = require('express');
const router = express.Router();
const {
  addOrderItems,
  getOrders,
  updateOrderStatus,
} = require('../controllers/order.controller');

// Need to implement auth middleware to protect fetching all orders later, 
// keeping it open for initial admin CRUD building phase.
router.route('/').post(addOrderItems).get(getOrders);
router.route('/:id/status').put(updateOrderStatus);

module.exports = router;
