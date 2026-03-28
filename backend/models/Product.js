const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: { type: String, required: true },
  description: { type: String, default: "" },
  image: { type: String, default: "" },
  features: { type: [String], default: [] },
  rating: { type: Number, default: 5, min: 1, max: 5 },
  reviews: { type: Number, default: 0 },
  stock: { type: Number, default: 0 },
  inStock: { type: Boolean, default: true },
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Product", productSchema);