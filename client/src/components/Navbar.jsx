import { useState, useEffect } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import BackButton from './BackButton';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const showBackButton = location.pathname !== '/';

  return (
    <>
      {/* Main Navbar */}
      <header className="navbar">
        <div className="navbar-container">
          {/* Left Section: Logo + Location */}
          <div className="navbar-left">
            {showBackButton && <BackButton />}
            <Link to="/" className="navbar-logo">
              <span className="logo-brand">ZARIF</span>
            </Link>
            
            <div className="navbar-location">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <span>{t('deliveringTo')}: Cairo</span>
            </div>
          </div>

          {/* Center Section: Search Bar */}
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder={t('searchPlaceholder') || 'What are you looking for?'}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="navbar-search-input"
              aria-label="Search"
            />
            <button type="submit" className="navbar-search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </form>

          {/* Right Section: Icons */}
          <div className="navbar-actions">
            <button
              className="navbar-action-btn"
              onClick={toggleLanguage}
              title={language === 'ar' ? 'English' : 'العربية'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                <path d="M2 12h20"></path>
              </svg>
              <span className="action-label">{language === 'ar' ? 'English' : 'عربي'}</span>
            </button>

            <Link to="/wishlist" className="navbar-action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
              <span className="action-label">{t('wishlist')}</span>
            </Link>

            <Link to="/account" className="navbar-action-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
              <span className="action-label">{t('account')}</span>
            </Link>

            <Link to="/cart" className="navbar-action-btn cart-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="action-label">{t('cart')}</span>
              <span className="cart-badge">0</span>
            </Link>
          </div>
        </div>

        {/* Categories Navigation Bar */}
        <div className="navbar-categories">
          <div className="navbar-container">
          <button
            className="categories-menu-btn"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
            <span>{t('allCategories') || 'All categories'}</span>
          </button>

          <div className="categories-links">
            {categories.map((cat) => (
              <Link
                key={cat._id}
                to={`/c/${cat.slug}`}
                className="category-link"
              >
                {language === 'ar' ? cat.name_ar : cat.name_en}
              </Link>
            ))}
          </div>
        </div>
        </div>
      </header>

      {/* Mobile Sidebar Menu */}
      {menuOpen && (
        <>
          <div className="navbar-overlay" onClick={closeMenu}></div>
          <nav className={`navbar-sidebar ${menuOpen ? 'open' : ''} sidebar-${language}`}>
            <div className="navbar-sidebar-header">
              <Link to="/" onClick={closeMenu} className="sidebar-brand">
                ZARIF
              </Link>
              <button className="sidebar-close" onClick={closeMenu}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="sidebar-search">
              <form onSubmit={handleSearch}>
                <input
                  type="text"
                  placeholder={t('searchPlaceholder')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type="submit">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                  </svg>
                </button>
              </form>
            </div>

            <ul className="sidebar-menu">
              <li>
                <Link to="/" onClick={closeMenu}>
                  {t('home')}
                </Link>
              </li>
              <li className="sidebar-section-title">{t('categories')}</li>
              {categories.map((cat) => (
                <li key={cat._id}>
                  <Link to={`/c/${cat.slug}`} onClick={closeMenu}>
                    {language === 'ar' ? cat.name_ar : cat.name_en}
                  </Link>
                </li>
              ))}
              <li className="sidebar-divider"></li>
              <li>
                <Link to="/wishlist" onClick={closeMenu}>
                  {t('wishlist')}
                </Link>
              </li>
              <li>
                <Link to="/account" onClick={closeMenu}>
                  {t('account')}
                </Link>
              </li>
            </ul>
          </nav>
        </>
      )}
    </>
  );
}
