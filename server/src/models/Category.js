const mongoose = require('mongoose');

const categorySchema = new mongoose.Schema(
  {
    name_ar: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Category', categorySchema);
