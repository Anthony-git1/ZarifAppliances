import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { language, t } = useLanguage();
  const numberFormatter = new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US');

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

  const productName = language === 'ar'
    ? (product.name_ar || product.name_en)
    : (product.name_en || product.name_ar);
  const productDescription = language === 'ar'
    ? (product.description_ar || product.description_en)
    : (product.description_en || product.description_ar);

  const specKeyPairs = {
    'الحجم': 'Size',
    'اللون': 'Color',
    'السعة': 'Capacity',
    'النوع': 'Type',
    'الطاقة': 'Power',
    'القدرة': 'Power',
    'عدد الشفرات': 'Blade Count',
    'عدد الشعلات': 'Burner Count',
    'الخامة': 'Material',
  };

  const specValuePairs = {
    'أبيض': 'White',
    'أسود': 'Black',
    'فضي': 'Silver',
    'ستانلس': 'Stainless Steel',
    'أمامي': 'Front Load',
    'شباك': 'Window',
    'سبليت': 'Split',
    'سقفية': 'Ceiling',
    'أرضية': 'Floor',
    'مايكروويف': 'Microwave',
  };

  const translateByLanguage = (value, pairs) => {
    if (typeof value !== 'string') return value;
    if (language === 'en') {
      return pairs[value] || value;
    }

    const reverseMatch = Object.entries(pairs).find(([, enValue]) => enValue === value);
    return reverseMatch ? reverseMatch[0] : value;
  };

  const localizeSpecKey = (key) => translateByLanguage(key, specKeyPairs);
  const localizeSpecValue = (value) => translateByLanguage(value, specValuePairs);

  return (
    <div className="product-detail-page">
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
                    <strong>{localizeSpecKey(key)}:</strong> {localizeSpecValue(value)}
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
                    {variant.color && (
                      <p>{language === 'ar' ? 'اللون' : 'Color'}: {localizeSpecValue(variant.color)}</p>
                    )}
                    {variant.capacity && <p>{language === 'ar' ? 'السعة' : 'Capacity'}: {variant.capacity}</p>}
                    <p className="price">
                      {t('price')}: {numberFormatter.format(variant.price)} {language === 'ar' ? 'جنيه' : 'EGP'}
                    </p>
                    {variant.compareAtPrice && (
                      <p className="compare-price">
                        {language === 'ar' ? 'السعر الأصلي' : 'Original Price'}: {numberFormatter.format(variant.compareAtPrice)} {language === 'ar' ? 'جنيه' : 'EGP'}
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
