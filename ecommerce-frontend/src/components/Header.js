// src/components/Header.js (NovaCart Redesign)

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectCartItems } from '../features/cart/cartSlice';

const CartIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
    </svg>
);

const Header = () => {
    const cartItems = useSelector(selectCartItems);
    const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

    return (
        <header className="navbar">
            <div className="container navbar-content">
                <Link to="/" className="logo-text">
                    <img src="/images/logo.svg" alt="NovaCart" style={{ height: '60px' }} />
                </Link>
                <div className="nav-links">
                    <Link to="/cart" className="cart-link" style={{ color: 'var(--brand-accent)' }}>
                        <CartIcon />
                        {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
                    </Link>

                </div>
            </div>
        </header>
    );
};

export default Header;