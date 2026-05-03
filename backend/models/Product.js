const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  description: String,
  price: Number,
  category: String, // cookies or cakes
  image: String
}, { timestamps: true });

module.exports = mongoose.model("Product", productSchema);
