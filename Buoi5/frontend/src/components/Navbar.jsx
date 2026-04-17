import { Link, useLocation } from 'react-router-dom';

function Navbar({ user, onLogout, cartCount }) {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo" style={{ textDecoration: 'none' }}>
          <span>🍜</span> FoodOrder
        </Link>

        {/* Navigation Links */}
        {user ? (
          <div className="navbar-links">
            <Link
              to="/"
              className={`navbar-link ${isActive('/') ? 'active' : ''}`}
            >
              🍽️ Menu
            </Link>
            <Link
              to="/cart"
              className={`navbar-link ${isActive('/cart') ? 'active' : ''}`}
              style={{ position: 'relative' }}
            >
              🛒 Giỏ hàng
              {cartCount > 0 && (
                <span className="navbar-cart-badge">{cartCount}</span>
              )}
            </Link>
            <Link
              to="/orders"
              className={`navbar-link ${isActive('/orders') ? 'active' : ''}`}
            >
              📋 Đơn hàng
            </Link>
            <Link
              to="/notifications"
              className={`navbar-link ${isActive('/notifications') ? 'active' : ''}`}
            >
              🔔 Thông báo
            </Link>
          </div>
        ) : (
          <div className="navbar-links">
            <Link
              to="/login"
              className={`navbar-link ${isActive('/login') ? 'active' : ''}`}
            >
              Đăng nhập
            </Link>
            <Link
              to="/register"
              className={`navbar-link ${isActive('/register') ? 'active' : ''}`}
            >
              Đăng ký
            </Link>
          </div>
        )}

        {/* User info */}
        {user && (
          <div className="navbar-user">
            <span className="navbar-username">{user.fullName || user.username}</span>
            <div className="navbar-avatar">
              {(user.fullName || user.username || '?').charAt(0).toUpperCase()}
            </div>
            <button className="btn btn-ghost btn-sm" onClick={onLogout}>
              Đăng xuất
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
