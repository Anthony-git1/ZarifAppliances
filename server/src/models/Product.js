const mongoose = require('mongoose');

const variantSchema = new mongoose.Schema(
  {
    sku: { type: String, required: true },
    color: String,
    capacity: String,
    price: { type: Number, required: true }, // integers (EGP)
    compareAtPrice: Number,
    stockQty: { type: Number, default: 0 },
    status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  },
  { _id: false }
);

const productSchema = new mongoose.Schema(
  {
    categorySlug: { type: String, required: true },
    name_ar: { type: String, required: true },
    name_en: String,
    brand: String,
    description_ar: String,
    description_en: String,
    images: [String],
    attributes: mongoose.Schema.Types.Mixed, // free-form object
    variants: [variantSchema],
  },
  { timestamps: true }
);

// Indexes
productSchema.index({ categorySlug: 1, brand: 1 });
productSchema.index({ 'variants.price': 1 });
productSchema.index({ name_ar: 'text', brand: 'text' });

module.exports = mongoose.model('Product', productSchema);
