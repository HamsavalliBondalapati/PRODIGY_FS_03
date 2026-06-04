const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  customerName: String,
  address: String,
  paymentMethod: String,
  products: Array,
  totalAmount: Number,
  status: {
    type: String,
    default: "Order Placed"
  }
});

module.exports = mongoose.model("Order", orderSchema);