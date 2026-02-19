const express = require('express');
const router = express.Router();
const Product = require('../models/Product');

const escapeRegExp = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const parsePriceToEgp = (value) => {
  if (value === undefined || value === null || value === '') {
    return null;
  }

  const normalized = String(value).trim().replace(',', '.');
  const parsed = Number.parseFloat(normalized);

  if (Number.isNaN(parsed)) {
    return null;
  }

  return Math.round(parsed);
};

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
    const minPriceEgp = parsePriceToEgp(minPrice);
    const maxPriceEgp = parsePriceToEgp(maxPrice);
    let minBound = minPriceEgp;
    let maxBound = maxPriceEgp;

    if (
      minBound !== null &&
      maxBound !== null &&
      minBound > maxBound
    ) {
      [minBound, maxBound] = [maxBound, minBound];
    }

    if (minBound !== null || maxBound !== null) {
      filter.variants = { $elemMatch: {} };
      if (minBound !== null) {
        filter.variants.$elemMatch.price = { $gte: minBound };
      }
      if (maxBound !== null) {
        if (!filter.variants.$elemMatch.price) {
          filter.variants.$elemMatch.price = {};
        }
        filter.variants.$elemMatch.price.$lte = maxBound;
      }
    }

    // Smart partial search (optional q parameter)
    if (q) {
      const searchableFields = ['name_ar', 'name_en', 'brand', 'description_ar', 'description_en'];
      const tokens = String(q)
        .trim()
        .split(/\s+/)
        .filter(Boolean);

      if (tokens.length > 0) {
        const tokenClauses = tokens.map((token) => {
          const regex = new RegExp(escapeRegExp(token), 'i');
          return {
            $or: searchableFields.map((field) => ({ [field]: regex })),
          };
        });

        if (!filter.$and) {
          filter.$and = [];
        }
        filter.$and.push(...tokenClauses);
      }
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
