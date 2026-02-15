import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../styles/navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [categories, setCategories] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch('/api/categories')
      .then((res) => res.json())
      .then((data) => setCategories(data))
      .catch((err) => console.error(err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/c?q=${encodeURIComponent(searchQuery)}`);
      setSearchQuery('');
      setMenuOpen(false);
    }
  };

  return (
    <>
      {/* Main Navigation Bar */}
      <nav className="navbar">
        <div className="navbar-container">
          {/* Left: Hamburger + Logo */}
          <div className="navbar-left">
            <button
              className="navbar-hamburger"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <Link to="/" className="navbar-logo">
              Zarif Appliances
            </Link>
          </div>

          {/* Center: Search */}
          <form className="navbar-search" onSubmit={handleSearch}>
            <input
              type="text"
              placeholder="Search for a product..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="navbar-search-input"
            />
            <button type="submit" className="navbar-search-btn" aria-label="Search">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.35-4.35"></path>
              </svg>
            </button>
          </form>

          {/* Right: Icons */}
          <div className="navbar-right">
            <Link to="/wishlist" className="navbar-icon-btn" title="Wishlist">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
              </svg>
            </Link>
            <Link to="/account" className="navbar-icon-btn" title="Account">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </Link>
            <Link to="/cart" className="navbar-icon-btn cart-icon" title="Cart">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              <span className="cart-badge">0</span>
            </Link>
          </div>
        </div>
      </nav>

      {/* Categories Navigation */}
      <nav className="navbar-categories">
        <div className="navbar-container">
          <Link to="/" className="category-link">All Products</Link>
          {categories.map((cat) => (
            <Link key={cat._id} to={`/c/${cat.slug}`} className="category-link">
              {cat.name_ar}
            </Link>
          ))}
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && <div className="nav-overlay" onClick={() => setMenuOpen(false)}></div>}

      {/* Mobile Sidebar Menu */}
      <nav className={`navbar-sidebar ${menuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>Zarif Appliances</h2>
          <button className="sidebar-close" onClick={() => setMenuOpen(false)}>
            ✕
          </button>
        </div>
        <ul className="sidebar-menu">
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><hr /></li>
          <li><strong>Categories</strong></li>
          {categories.map((cat) => (
            <li key={cat._id}>
              <Link to={`/c/${cat.slug}`} onClick={() => setMenuOpen(false)}>
                {cat.name_ar}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
