const mongoose = require("mongoose");

const OrderSchema = new mongoose.Schema({
  products: [
    {
      productId: String,
      name: String,
      price: Number,
      quantity: Number,
    }
  ],
  totalAmount: Number,
  paymentStatus: { type: String, default: "PENDING" },
  paymentMethod: String,
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Order", OrderSchema);