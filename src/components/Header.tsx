import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../store';

const Header: React.FC = () => {
  const { cart, isDarkMode, toggleTheme } = useStore();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <header className={`header ${isDarkMode ? 'dark' : ''}`}>
      <div className="container">
        <Link to="/" className="logo">
          <h1>ShopEasy</h1>
        </Link>
        
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/cart" className="cart-link">
            Cart ({cartCount})
          </Link>
          <button onClick={toggleTheme} className="theme-toggle">
            {isDarkMode ? '☀️' : '🌙'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;