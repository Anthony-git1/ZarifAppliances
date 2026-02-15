import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function Cart() {
  const { t } = useLanguage();

  return (
    <div className="page">
      <main className="empty-state">
        <div className="empty-state-icon">🛒</div>
        <h2>{t('emptyCart') || 'Your cart is empty'}</h2>
        <p>{t('addItemsToCart') || 'Start adding items to your shopping cart'}</p>
        <Link to="/" className="btn-primary">
          {t('continueShopping') || 'Continue Shopping'}
        </Link>
      </main>
    </div>
  );
}
