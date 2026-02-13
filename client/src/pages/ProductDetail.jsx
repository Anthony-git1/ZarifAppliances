import { useParams } from 'react-router-dom';
import { useEffect, useState } from 'react';

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error('Product not found');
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
  }, [id]);

  if (loading) return <div className="loading">جاري التحميل...</div>;
  if (error) return <div className="error">خطأ: {error}</div>;
  if (!product) return <div className="error">المنتج غير موجود</div>;

  const firstVariant = product.variants?.[0];

  return (
    <div className="product-detail-page">
      <header className="header">
        <h1>{product.name_ar}</h1>
      </header>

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
