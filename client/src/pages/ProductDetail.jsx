import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import BackButton from '../components/BackButton';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { language, t } = useLanguage();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error(t('productNotFound'));
        return res.json();
      })
      .then((data) => {
        setProduct(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id, t]);

  if (loading) return <div className="loading">{t('loading')}</div>;
  if (error) return <div className="error">{t('error')}: {error}</div>;
  if (!product) return <div className="error">{t('productNotFound')}</div>;

  const productName = language === 'ar' ? product.name_ar : product.name_en;
  const productDescription = language === 'ar' ? product.description_ar : product.description_en;

  return (
    <div className="product-detail-page">
      <div className="page-container">
        <BackButton />
      </div>

      <main className="product-detail">
        <section className="images">
          {product.images && product.images.length > 0 ? (
            <img src={product.images[0]} alt={productName} />
          ) : (
            <div className="no-image">{t('noProductsFound')}</div>
          )}
        </section>

        <section className="info">
          <h2>{productName}</h2>
          {product.brand && <p className="brand">{t('brand')}: {product.brand}</p>}
          {productDescription && (
            <p className="description">{productDescription}</p>
          )}

          {product.attributes && Object.keys(product.attributes).length > 0 && (
            <div className="attributes">
              <h3>{t('specifications')}</h3>
              <ul>
                {Object.entries(product.attributes).map(([key, value]) => (
                  <li key={key}>
                    <strong>{key}:</strong> {value}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {product.variants && product.variants.length > 0 && (
            <div className="variants">
              <h3>{t('variants')}</h3>
              <div className="variants-list">
                {product.variants.map((variant, idx) => (
                  <div key={idx} className="variant-card">
                    {variant.color && <p>{language === 'ar' ? 'اللون' : 'Color'}: {variant.color}</p>}
                    {variant.capacity && <p>{language === 'ar' ? 'السعة' : 'Capacity'}: {variant.capacity}</p>}
                    <p className="price">
                      {t('price')}: {(variant.price / 100).toFixed(2)} {language === 'ar' ? 'جنيه' : 'EGP'}
                    </p>
                    {variant.compareAtPrice && (
                      <p className="compare-price">
                        {language === 'ar' ? 'السعر الأصلي' : 'Original Price'}: {(variant.compareAtPrice / 100).toFixed(2)} {language === 'ar' ? 'جنيه' : 'EGP'}
                      </p>
                    )}
                    <p
                      className={`stock ${
                        variant.stockQty > 0 ? 'in-stock' : 'out-of-stock'
                      }`}
                    >
                      {variant.stockQty > 0 ? `${t('inStock')} (${variant.stockQty})` : t('outOfStock')}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
