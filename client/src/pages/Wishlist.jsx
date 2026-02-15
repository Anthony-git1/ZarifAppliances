import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function Wishlist() {
  const { t } = useLanguage();

  return (
    <div className="page">
      <main className="empty-state">
        <div className="empty-state-icon">❤️</div>
        <h2>{t('emptyWishlist') || 'Your wishlist is empty'}</h2>
        <p>{t('addItemsToWishlist') || 'Save items you love for later'}</p>
        <Link to="/" className="btn-primary">
          {t('continueShopping') || 'Continue Shopping'}
        </Link>
      </main>
    </div>
  );
}
