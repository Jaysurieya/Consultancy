const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      default: '',
    },
    image: {
      type: String,
      required: true,
    },
    details: {
      type: [String],
      default: [],
    },
    inStock: {
      type: Boolean,
      default: true,
    },
    isBulk: {
      type: Boolean,
      default: false,
    },
    moq: {
      type: Number,
      default: 1, // Minimum Order Quantity
    },
    tiers: [
      {
        min: { type: Number, required: true },
        max: { type: Number, required: true },
        price: { type: Number, required: true },
      }
    ]
  },
  {
    timestamps: true,
  }
);

const Product = mongoose.model('Product', productSchema);

module.exports = Product;
