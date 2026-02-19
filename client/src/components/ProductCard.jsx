import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function ProductCard({ product }) {
  const { language } = useLanguage();
  const numberFormatter = new Intl.NumberFormat(language === 'ar' ? 'ar-EG' : 'en-US');
  const firstVariant = product.variants?.[0];
  const price = Number.isFinite(firstVariant?.price)
    ? numberFormatter.format(firstVariant.price)
    : 'N/A';
  const productName = language === 'ar'
    ? (product.name_ar || product.name_en)
    : (product.name_en || product.name_ar);

  return (
    <Link to={`/p/${product._id}`} className="product-card">
      <div className="product-image">
        {product.images && product.images.length > 0 ? (
          <img src={product.images[0]} alt={productName} />
        ) : (
          <div className="no-image">{language === 'ar' ? 'بلا صورة' : 'No Image'}</div>
        )}
      </div>
      <div className="product-info">
        <h3>{productName}</h3>
        {product.brand && <p className="brand">{product.brand}</p>}
        <p className="price">{price} {language === 'ar' ? 'جنيه' : 'EGP'}</p>
      </div>
    </Link>
  );
}
