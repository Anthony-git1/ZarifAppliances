const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

// GET /api/products
router.get('/', async (req, res) => {
  try {
    const { category, brand, minPrice, maxPrice, q, page = 1, limit = 12 } = req.query;
    const filter = {};

    // Category filter
    if (category) {
      filter.categorySlug = category;
    }

    // Brand filter
    if (brand) {
      filter.brand = brand;
    }

    // Price range filter (on variants)
    if (minPrice || maxPrice) {
      filter.variants = { $elemMatch: {} };
      if (minPrice) {
        filter.variants.$elemMatch.price = { $gte: parseInt(minPrice, 10) };
      }
      if (maxPrice) {
        if (!filter.variants.$elemMatch.price) {
          filter.variants.$elemMatch.price = {};
        }
        filter.variants.$elemMatch.price.$lte = parseInt(maxPrice, 10);
      }
    }

    // Text search (optional q parameter)
    if (q) {
      filter.$text = { $search: q };
    }

    const skip = (parseInt(page, 10) - 1) * parseInt(limit, 10);
    const products = await Product.find(filter)
      .skip(skip)
      .limit(parseInt(limit, 10))
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(filter);

    res.json({
      data: products,
      pagination: {
        page: parseInt(page, 10),
        limit: parseInt(limit, 10),
        total,
        pages: Math.ceil(total / parseInt(limit, 10)),
      },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/products/:id
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
