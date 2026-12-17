const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  slug: {
    type: String,
    unique: true,
    sparse: true,
    trim: true
  },
  description: {
    type: String,
    default: ""
  },
  categoryId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category",
    default: null
  },
  subcategoryIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Category"
  }],
  offerId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Offer",
    default: null
  },
  isActive: {
    type: Boolean,
    default: true
  },

  // Storefront product labels
  isBestSeller: {
    type: Boolean,
    default: false
  },
  isNewArrival: {
    type: Boolean,
    default: false
  },
  isOnSale: {
    type: Boolean,
    default: false
  },
  isSoldOut: {
    type: Boolean,
    default: false
  },

  details: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  }
}, { timestamps: true });

productSchema.index({ categoryId: 1, isActive: 1 });
productSchema.index({ name: "text", description: "text" });

// Storefront filtering indexes
productSchema.index({
  isActive: 1,
  isBestSeller: 1,
  createdAt: -1
});

productSchema.index({
  isActive: 1,
  isNewArrival: 1,
  createdAt: -1
});

module.exports = mongoose.model("Product", productSchema);