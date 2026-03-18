const express = require("express");
const Order = require("../models/Order");

const router = express.Router();

// Create order in my website
router.post("/", async (req, res) => {
  try {
    const { products, totalAmount, paymentStatus, paymentMethod } = req.body;

    const order = await Order.create({
      products,
      totalAmount,
      paymentStatus: paymentStatus || "PENDING",
      paymentMethod: paymentMethod || "PAYPAL"
    });

    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// shows order history
router.get("/", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;