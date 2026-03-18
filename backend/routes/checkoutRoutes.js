const express = require("express");
const router = express.Router();
const Stripe = require("stripe");
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const Order = require("../models/Order");

router.post("/stripe", async (req, res) => {
  try {
    const { productId, name, price } = req.body;

    if (!productId || !name || price === undefined) {
      return res.status(400).json({ error: "Missing product data" });
    }

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "eur",
            product_data: { name },
            unit_amount: Math.round(Number(price) * 100)
          },
          quantity: 1
        }
      ],
      success_url: `http://localhost:5000/orders.html?status=success&productId=${productId}&name=${encodeURIComponent(name)}&price=${price}`,
      cancel_url: `http://localhost:5000/product.html?id=${productId}`
    });

    res.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    res.status(500).json({ error: err.message });
  }
});

router.post("/save-order", async (req, res) => {
  try {
    console.log("SAVE ORDER BODY:", req.body);

    const { productId, name, price } = req.body;

    if (!productId || !name || price === undefined) {
      return res.status(400).json({ error: "Missing order data" });
    }

    const newOrder = await Order.create({
      products: [
        {
          productId,
          name,
          price: Number(price),
          quantity: 1
        }
      ],
      totalAmount: Number(price),
      paymentStatus: "PAID",
      paymentMethod: "STRIPE",
      createdAt: new Date()
    });

    console.log("ORDER SAVED:", newOrder);

    res.status(201).json({
      success: true,
      message: "Order saved successfully",
      order: newOrder
    });
  } catch (err) {
    console.error("SAVE ORDER ERROR:", err);
    res.status(500).json({
      success: false,
      error: err.message
    });
  }
});

module.exports = router;