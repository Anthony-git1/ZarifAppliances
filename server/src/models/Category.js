const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name_ar: { type: String, required: true },
    name_en: { type: String },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
