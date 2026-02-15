import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

export default function Account() {
  const { t } = useLanguage();

  return (
    <div className="page">
      <main className="account-page">
        <div className="account-container">
          <div className="account-header">
            <div className="account-avatar">👤</div>
            <h2>{t('myAccount') || 'My Account'}</h2>
          </div>

          <div className="account-menu">
            <Link to="/orders" className="account-menu-item">
              <span>📦</span>
              <span>{t('myOrders') || 'My Orders'}</span>
            </Link>
            <Link to="/wishlist" className="account-menu-item">
              <span>❤️</span>
              <span>{t('wishlist') || 'Wishlist'}</span>
            </Link>
            <Link to="/settings" className="account-menu-item">
              <span>⚙️</span>
              <span>{t('settings') || 'Settings'}</span>
            </Link>
            <button className="account-menu-item">
              <span>🚪</span>
              <span>{t('logout') || 'Logout'}</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
