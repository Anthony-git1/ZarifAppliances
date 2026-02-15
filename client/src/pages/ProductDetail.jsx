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

  useEffect(() =>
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
            <img src={product.images[0]} alt={product.name_ar} />
          ) : (
            <div className="no-image">لا توجد صور</div>
          )}
        </section>

        <section className="info">
          <h2>{product.name_ar}</h2>
          {product.brand && <p className="brand">العلامة: {product.brand}</p>}
          {product.description_ar && (
            <p className="description">{product.description_ar}</p>
          )}

          {product.attributes && Object.keys(product.attributes).length > 0 && (
            <div className="attributes">
              <h3>المواصفات</h3>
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
              <h3>الخيارات المتاحة</h3>
              <div className="variants-list">
                {product.variants.map((variant, idx) => (
                  <div key={idx} className="variant-card">
                    {variant.color && <p>اللون: {variant.color}</p>}
                    {variant.capacity && <p>السعة: {variant.capacity}</p>}
                    <p className="price">
                      السعر: {(variant.price / 100).toFixed(2)} جنيه
                    </p>
                    {variant.compareAtPrice && (
                      <p className="compare-price">
                        السعر الأصلي: {(variant.compareAtPrice / 100).toFixed(2)} جنيه
                      </p>
                    )}
                    <p
                      className={`stock ${
                        variant.stockQty > 0 ? 'in-stock' : 'out-of-stock'
                      }`}
                    >
                      {variant.stockQty > 0 ? `متوفر (${variant.stockQty})` : 'غير متوفر'}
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
