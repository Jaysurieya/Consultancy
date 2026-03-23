const Order = require('../models/order.model');

// @desc    Create new order
// @route   POST /api/orders
// @access  Public (or Private if users are logged in)
const addOrderItems = async (req, res) => {
  try {
    const {
      buyerName,
      buyerEmail,
      items,
      shippingAddress,
      paymentMethod,
      totalAmount,
    } = req.body;

    if (items && items.length === 0) {
      res.status(400).json({ message: 'No order items' });
      return;
    } else {
      const order = new Order({
        buyerName,
        buyerEmail,
        items,
        shippingAddress,
        paymentMethod,
        totalAmount,
        userId: req.user ? req.user._id : undefined, // Attach user if available
      });

      const createdOrder = await order.save();
      res.status(201).json(createdOrder);
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error creating order', error: error.message });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
const getOrders = async (req, res) => {
  try {
    const orders = await Order.find({}).sort({ createdAt: -1 }); // Newest first
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: 'Server Error fetching orders', error: error.message });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = req.body.status || order.status;
      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error updating order status', error: error.message });
  }
};

module.exports = {
  addOrderItems,
  getOrders,
  updateOrderStatus,
};
