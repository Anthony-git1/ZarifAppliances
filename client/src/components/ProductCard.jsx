import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const firstVariant = product.variants?.[0];
  const price = firstVariant?.price ? (firstVariant.price / 100).toFixed(2) : 'N/A';

  return (
    <Link to={`/p/${product._id}`} className="product-card">
      <div className="product-image">
        {product.images && product.images.length > 0 ? (
          <img src={product.images[0]} alt={product.name_ar} />
        ) : (
          <div className="no-image">بلا صورة</div>
        )}
      </div>
      <div className="product-info">
        <h3>{product.name_ar}</h3>
        {product.brand && <p className="brand">{product.brand}</p>}
        <p className="price">{price} جنيه</p>
      </div>
    </Link>
  );
}
