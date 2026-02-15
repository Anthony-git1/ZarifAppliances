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
              🔍
            </button>
          </form>

          {/* Right: Icons */}
          <div className="navbar-right">
            <Link to="/wishlist" className="navbar-icon-btn" title="Wishlist">
              ❤️
            </Link>
            <Link to="/account" className="navbar-icon-btn" title="Account">
              👤
            </Link>
            <Link to="/cart" className="navbar-icon-btn cart-icon" title="Cart">
              🛒
              <span className="cart-badge">0</span>
            </Link>
          </div>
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
