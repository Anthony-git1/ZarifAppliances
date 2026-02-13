# ظريف للأجهزة الكهربائية (Zarif Appliances)

MERN e-commerce MVP for a local appliances shop in Egypt, with Arabic RTL support.

## Milestone 1: Catalog Browsing & Product Detail Pages

### Tech Stack
- **Backend:** Node.js + Express + MongoDB + Mongoose
- **Frontend:** React + Vite + React Router
- **Styling:** CSS (RTL-optimized, mobile-first)
- **Database:** MongoDB (local or cloud)

### Project Structure
```
ZarifAppliances/
├── server/                    # Backend
│   ├── src/
│   │   ├── server.js          # Express app & routes setup
│   │   ├── models/
│   │   │   ├── Category.js    # Category schema
│   │   │   └── Product.js     # Product schema with variants
│   │   ├── routes/
│   │   │   ├── health.js      # GET /api/health
│   │   │   ├── categories.js  # GET /api/categories
│   │   │   └── products.js    # GET /api/products, GET /api/products/:id
│   │   └── seed/
│   │       ├── products.json  # Sample data
│   │       └── seed.js        # Seed script
│   ├── .env.example
│   ├── package.json
│   └── .gitignore
├── client/                    # Frontend
│   ├── src/
│   │   ├── main.jsx           # Entry point
│   │   ├── App.jsx            # Router
│   │   ├── pages/
│   │   │   ├── Home.jsx       # /, browse categories
│   │   │   ├── ProductList.jsx # /c/:slug, grid + filters
│   │   │   └── ProductDetail.jsx # /p/:id, full product info
│   │   ├── components/
│   │   │   └── ProductCard.jsx # Reusable product card
│   │   └── styles/
│   │       └── base.css       # RTL, mobile-first layout
│   ├── index.html             # RTL setup + Cairo font
│   ├── vite.config.js         # Proxy /api to backend
│   ├── package.json
│   └── .gitignore
├── README.md
└── LICENSE
```

### Quick Start

#### Prerequisites
- Node.js ≥ 16
- MongoDB running locally (default: `mongodb://localhost:27017`) or set `MONGO_URI` in `.env`

#### 1. Backend Setup
```bash
cd server
cp .env.example .env
# Edit .env if needed (default ports and URIs should work locally)
npm install
npm run seed      # seed categories and products
npm run dev       # start dev server on http://localhost:5000
```

#### 2. Frontend Setup (in a new terminal)
```bash
cd client
npm install
npm run dev       # start dev server on http://localhost:5173
```

#### 3. Open in Browser
- Visit **http://localhost:5173**
- Browse categories, filter products by brand/price, and view product details

### API Endpoints

| Method | Route | Description |
| --- | --- | --- |
| GET | `/api/health` | Server health check |
| GET | `/api/categories` | List all categories |
| GET | `/api/products` | List products (with filters) |
| GET | `/api/products/:id` | Get single product |

#### Query Params for `/api/products`
- `category` – Filter by category slug
- `brand` – Filter by brand
- `minPrice` – Minimum price (in piastres)
- `maxPrice` – Maximum price (in piastres)
- `q` – Full-text search on name_ar and brand
- `page` – Pagination (default: 1)
- `limit` – Items per page (default: 12)

### Features
✓ Arabic RTL layout (Cairo font)
✓ Category browsing
✓ Product filtering (brand, price range, text search)
✓ Product detail pages with variants
✓ Mobile-responsive design
✓ Clean, minimal code

### Notes
- Images are left empty (placeholders only); integrate image hosting separately
- Prices stored as integers (EGP in piastres; divide by 100 to display in LE)
- No cart, payments, or delivery in Milestone 1
- MongoDB indexes created on: `categorySlug`, `brand`, `variants.price`, and text search

### License
MIT

---

**Next Steps (Milestone 2+):** Add cart, checkout, order management, and admin panel.
