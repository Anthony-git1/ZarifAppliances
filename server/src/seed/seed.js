require('dotenv').config();
const mongoose = require('mongoose');
const fs = require('fs');
const path = require('path');
const Category = require('../models/Category');
const Product = require('../models/Product');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/zarif-appliances';

const categories = [
  { name_ar: 'ثلاجات', name_en: 'Refrigerators', slug: 'refrigerators' },
  { name_ar: 'غسالات', name_en: 'Washing Machines', slug: 'washing-machines' },
  { name_ar: 'مكيفات', name_en: 'Air Conditioners', slug: 'air-conditioners' },
  { name_ar: 'ميكروويف', name_en: 'Microwaves', slug: 'microwaves' },
  { name_ar: 'بوتاجازات وأفران', name_en: 'Cookers & Ovens', slug: 'cookers-ovens' },
  { name_ar: 'أجهزة منزلية صغيرة', name_en: 'Small Appliances', slug: 'small-appliances' },
];

async function seed() {
  try {
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✓ Connected to MongoDB');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    console.log('✓ Cleared existing data');

    // Seed categories
    await Category.insertMany(categories);
    console.log(`✓ Seeded ${categories.length} categories`);

    // Read and seed products
    const productsPath = path.join(__dirname, 'products.json');
    const productsData = JSON.parse(fs.readFileSync(productsPath, 'utf8'));

    for (const productData of productsData) {
      // Upsert by primary variant SKU
      const primarySku = productData.variants[0]?.sku;
      if (!primarySku) {
        console.warn('Skipping product with no SKU:', productData.name_ar);
        continue;
      }

      await Product.updateOne(
        { 'variants.sku': primarySku },
        { $set: productData },
        { upsert: true }
      );
    }
    console.log(`✓ Seeded ${productsData.length} products`);

    console.log('✓ Seed completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('✗ Seed failed:', error.message);
    process.exit(1);
  }
}

seed();
