// src/screens/CheckoutScreen.js (NovaCart Redesign)

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { selectCartItems, selectCartTotal, clearCart } from '../features/cart/cartSlice';
import Message from '../components/Message';
import Loader from '../components/Loader';

const CheckoutScreen = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartItems = useSelector(selectCartItems);
    const cartTotal = useSelector(selectCartTotal);

    // Form State (Step 2: Shipping)
    const [address, setAddress] = useState('123 NovaCart Lane');
    const [city, setCity] = useState('Rawalpindi');
    const [postalCode, setPostalCode] = useState('46000');
    const [country, setCountry] = useState('Pakistan');

    // Step 3: Payment
    const [paymentMethod, setPaymentMethod] = useState('CreditCard');

    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(null);
    const [error, setError] = useState(null);

    const placeOrderHandler = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        setSuccess(null);

        if (cartItems.length === 0) {
            setError('Your cart is empty. Please add items to place an order.');
            setLoading(false);
            return;
        }

        try {
            // ... (API call logic remains unchanged) ...
            const orderPayload = {
                orderItems: cartItems.map(item => ({
                    productId: item.productId, name: item.name, quantity: item.quantity, price: item.price,
                })),
                shippingAddress: { address, city, postalCode, country },
                paymentMethod,
                itemsPrice: Number(cartTotal),
                totalPrice: Number(cartTotal),
            };

            const config = { headers: { 'Content-Type': 'application/json' } };
            const { data } = await axios.post('http://localhost:5000/api/orders', orderPayload, config);

            dispatch(clearCart());
            setSuccess(`Order ${data.orderId} submitted successfully! Redirecting...`);
            setTimeout(() => navigate('/', { state: { orderSuccess: true, orderId: data.orderId } }), 2000);

        } catch (err) {
            setError(err.response && err.response.data.message ? err.response.data.message : err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container">
            <h1 style={{ marginBottom: '2rem' }}>Checkout</h1>

            {loading && <Loader />}
            {error && <Message variant="danger">{error}</Message>}
            {success && <Message variant="success">{success}</Message>}

            {cartItems.length === 0 && !success ? (
                <Message variant="info">No items in cart to checkout. <Link to="/">Shop Now</Link></Message>
            ) : (
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 2fr', gap: '3rem' }}>

                    {/* Shipping Form / Payment Selection */}
                    <div className="filter-panel">
                        <form onSubmit={placeOrderHandler} className="checkout-form">
                            <h2 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Shipping Details</h2>

                            <div className="form-group">
                                <label>Address</label>
                                <input type="text" required value={address} onChange={(e) => setAddress(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>City</label>
                                <input type="text" required value={city} onChange={(e) => setCity(e.target.value)} />
                            </div>
                            <div className="form-group">
                                <label>Country</label>
                                <input type="text" required value={country} onChange={(e) => setCountry(e.target.value)} />
                            </div>

                            <h2 style={{ margin: '2.5rem 0 1rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>Payment Method</h2>
                            <div className="form-group">
                                <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
                                    <option value="CreditCard">Credit Card</option>
                                    <option value="CashOnDelivery">Cash on Delivery</option>
                                </select>
                            </div>

                            <button type="submit" className="btn-base btn-block btn-accent" style={{ marginTop: '20px' }} disabled={cartItems.length === 0 || loading}>
                                Complete Order (${cartTotal})
                            </button>
                        </form>
                    </div>

                    {/* Order Summary */}
                    <div className="checkout-summary-box" style={{ top: '100px' }}>
                        <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem', marginBottom: '1rem' }}>Your Items</h3>
                        <ul style={{ maxHeight: '300px', overflowY: 'auto', paddingRight: '1rem' }}>
                            {cartItems.map(item => (
                                <li key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px dotted #eee' }}>
                                    <span>{item.name} x {item.quantity}</span>
                                    <span style={{ fontWeight: '600' }}>${(item.price * item.quantity).toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                        <hr style={{ border: 'none', borderTop: '2px solid var(--border-color)', margin: '15px 0' }} />
                        <h2 style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--brand-primary)', fontSize: '1.8rem' }}>
                            Total: <span>${cartTotal}</span>
                        </h2>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CheckoutScreen;