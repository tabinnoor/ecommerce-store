import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import {
    selectCartItems,
    selectCartTotal,
    selectCartError,
    removeFromCart,
    updateCartQuantity
} from '../features/cart/cartSlice';
import Message from '../components/Message';
import QtySelector from '../components/QtySelector';

const CartScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);
    const cartError = useSelector(selectCartError);

    const handleRemove = (productId) => {
        dispatch(removeFromCart({ productId }));
    };

    const handleQuantityChange = (productId, qty) => {
        dispatch(updateCartQuantity({ productId, quantity: Number(qty) }));
    };

    const handleCheckout = () => {
        navigate('/checkout');
    };

    return (
        <div className="container" style={{ marginTop: '3rem' }}>
            <h1 className="animate-fade-up" style={{ marginBottom: '2rem' }}>Your Shopping Cart</h1>

            {cartError && <Message variant="danger">{cartError}</Message>}

            {cartItems.length === 0 ? (
                <div className="animate-fade-up">
                    <Message variant="info">
                        Your cart is empty. <Link to="/" style={{ fontWeight: 'bold', textDecoration: 'underline' }}>Start Shopping</Link>
                    </Message>
                </div>
            ) : (
                <div className="cart-grid animate-fade-up" style={{ animationDelay: '0.1s' }}>
                    {/* Cart Items List */}
                    <div className="cart-list">
                        {cartItems.map((item, index) => (
                            <div key={item.productId} className="cart-item" style={{ animationDelay: `${index * 0.1}s` }}>
                                <Link to={`/product/${item.productId}`}>
                                    <img src={item.image} alt={item.name} className="cart-item-image" />
                                </Link>

                                <div className="cart-item-info">
                                    <Link to={`/product/${item.productId}`} style={{ fontSize: '1.2rem', fontWeight: '600', display: 'block', marginBottom: '0.5rem' }}>
                                        {item.name}
                                    </Link>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                                        Category: {item.category || 'General'}
                                    </div>
                                    <div style={{ color: 'var(--primary)', fontWeight: '700', marginTop: '0.5rem' }}>
                                        ${item.price.toFixed(2)}
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                    <QtySelector
                                        quantity={item.quantity}
                                        countInStock={item.countInStock}
                                        onChange={(val) => handleQuantityChange(item.productId, val)}
                                    />

                                    <button
                                        onClick={() => handleRemove(item.productId)}
                                        className="btn-remove"
                                        title="Remove Item"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="3 6 5 6 21 6"></polyline>
                                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Order Summary */}
                    <div className="cart-summary-card">
                        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Order Summary</h2>

                        <div className="summary-row">
                            <span>Subtotal</span>
                            <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)} items</span>
                        </div>
                        <div className="summary-row">
                            <span>Shipping</span>
                            <span style={{ color: 'var(--accent)', fontWeight: '600' }}>Free</span>
                        </div>
                        <div className="summary-row">
                            <span>Taxes</span>
                            <span>Calculated at checkout</span>
                        </div>

                        <div className="summary-total">
                            <span>Total</span>
                            <span>${cartTotal}</span>
                        </div>

                        <button
                            onClick={handleCheckout}
                            disabled={cartItems.length === 0}
                            className="btn-base btn-primary"
                            style={{ width: '100%', marginTop: '2rem', padding: '1rem' }}
                        >
                            Proceed to Checkout
                        </button>

                        <div style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
                            <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="1" y="3" width="15" height="13"></rect><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon><circle cx="5.5" cy="18.5" r="2.5"></circle><circle cx="18.5" cy="18.5" r="2.5"></circle></svg>
                                Free Shipping & Returns
                            </span>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartScreen;