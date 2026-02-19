import { useParams, useSearchParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProductList() {
  const { slug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [brands, setBrands] = useState([]);
  const [categories, setCategories] = useState([]);
  const { language, t } = useLanguage();

  const category = searchParams.get('category') || slug;
  const brand = searchParams.get('brand') || '';
  const minPrice = searchParams.get('minPrice') || '';
  const maxPrice = searchParams.get('maxPrice') || '';
  const q = searchParams.get('q') || '';

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data || []))
      .catch((err) => console.error(err));
  }, []);

  useEffect(() => {
    const params = new URLSearchParams();
    if (category) params.append('category', category);
    if (q) params.append('q', q);
    if (brand) params.append('brand', brand);
    if (minPrice) params.append('minPrice', minPrice);
    if (maxPrice) params.append('maxPrice', maxPrice);
    params.append('page', 1);
    params.append('limit', 12);

    fetch(`/api/products?${params.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.data || []);
        // Extract unique brands from products
        const uniqueBrands = [
          ...new Set(data.data.map((p) => p.brand).filter(Boolean)),
        ];
        setBrands(uniqueBrands);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [category, brand, minPrice, maxPrice, q]);

  const handleFilterChange = (newParams) => {
    setSearchParams(newParams);
  };

  const formatSlug = (value) =>
    value
      ? value
          .split('-')
          .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
          .join(' ')
      : '';

  const currentCategory = category
    ? categories.find((cat) => cat.slug === category)
    : null;

  const categoryTitle = currentCategory
    ? (
      language === 'ar'
        ? (currentCategory.name_ar || currentCategory.name_en || formatSlug(category))
        : (currentCategory.name_en || currentCategory.name_ar || formatSlug(category))
    )
    : (category ? formatSlug(category) : t('products'));

  return (
    <div className="product-list-page">
      <header className="header">
        <h1>{categoryTitle}</h1>
        <p>{category ? t('categoryExpectations') : t('productsExpectations')}</p>
      </header>

      <main className="product-list-main">
        <aside className="filters">
          <h3>{t('filters')}</h3>

          <div className="filter-group">
            <label htmlFor="search">{t('search')}</label>
            <input
              id="search"
              type="text"
              placeholder={t('searchPlaceholder')}
              defaultValue={q}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams);
                if (e.target.value) {
                  params.set('q', e.target.value);
                } else {
                  params.delete('q');
                }
                handleFilterChange(params);
              }}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="brand">{t('brand')}</label>
            <select
              id="brand"
              value={brand}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams);
                if (e.target.value) {
                  params.set('brand', e.target.value);
                } else {
                  params.delete('brand');
                }
                handleFilterChange(params);
              }}
            >
              <option value="">{t('allProducts')}</option>
              {brands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-group">
            <label htmlFor="minPrice">{t('minPrice')}</label>
            <input
              id="minPrice"
              type="number"
              min="0"
              step="1"
              placeholder="0"
              defaultValue={minPrice}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams);
                const value = e.target.value;
                if (value) {
                  params.set('minPrice', value);
                  const currentMax = Number.parseInt(params.get('maxPrice') || '', 10);
                  const currentMin = Number.parseInt(value, 10);
                  if (!Number.isNaN(currentMax) && !Number.isNaN(currentMin) && currentMin > currentMax) {
                    params.set('maxPrice', value);
                  }
                } else {
                  params.delete('minPrice');
                }
                handleFilterChange(params);
              }}
            />
          </div>

          <div className="filter-group">
            <label htmlFor="maxPrice">{t('maxPrice')}</label>
            <input
              id="maxPrice"
              type="number"
              min="0"
              step="1"
              placeholder="999999"
              defaultValue={maxPrice}
              onChange={(e) => {
                const params = new URLSearchParams(searchParams);
                const value = e.target.value;
                if (value) {
                  params.set('maxPrice', value);
                  const currentMin = Number.parseInt(params.get('minPrice') || '', 10);
                  const currentMax = Number.parseInt(value, 10);
                  if (!Number.isNaN(currentMin) && !Number.isNaN(currentMax) && currentMax < currentMin) {
                    params.set('minPrice', value);
                  }
                } else {
                  params.delete('maxPrice');
                }
                handleFilterChange(params);
              }}
            />
          </div>
        </aside>

        <section className="products">
          {loading ? (
            <p>{t('loading')}</p>
          ) : products.length === 0 ? (
            <p>{t('noProductsFound')}</p>
          ) : (
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
