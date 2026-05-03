const Order = require("../models/Order");

// Create order (user)
exports.createOrder = async (req, res) => {
  try {
    const order = await Order.create({
      user: req.user.id,
      items: req.body.items,
      totalPrice: req.body.totalPrice
    });

    res.json(order);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Get logged-in user's orders
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("items.product");

    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};

// Admin: get all orders
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "email")
      .populate("items.product");

    res.json(orders);
  } catch (err) {
    res.status(500).json(err);
  }
};
