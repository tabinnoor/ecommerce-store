// src/components/Footer.js

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FaInstagram, FaTwitter, FaFacebook, FaCcVisa, FaCcMastercard, FaCcPaypal, FaTimes } from 'react-icons/fa';

const Footer = () => {
    const [email, setEmail] = useState('');
    const [activeModal, setActiveModal] = useState(null);

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            alert(`Thank you for subscribing with ${email}!`);
            setEmail('');
        }
    };

    const openModal = (modalName) => {
        setActiveModal(modalName);
    };

    const closeModal = () => {
        setActiveModal(null);
    };

    const modalContent = {
        shipping: {
            title: "Shipping Policy",
            content: (
                <>
                    <p><strong>Free Shipping:</strong> We offer free standard shipping on all orders over $50.</p>
                    <p><strong>Processing Time:</strong> Orders are processed within 1-2 business days.</p>
                    <p><strong>Delivery:</strong> Standard shipping takes 3-5 business days. Express options available at checkout.</p>
                    <p><strong>International:</strong> We currently ship to select international destinations. Duties and taxes may apply.</p>
                </>
            )
        },
        faq: {
            title: "Frequently Asked Questions",
            content: (
                <>
                    <p><strong>How do I track my order?</strong><br />You will receive a tracking link via email once your order ships.</p>
                    <p><strong>Can I change my order?</strong><br />Please contact support within 1 hour of placing your order to make changes.</p>
                    <p><strong>Do you offer gift wrapping?</strong><br />Yes, you can select gift wrapping at checkout for a small fee.</p>
                </>
            )
        },
        privacy: {
            title: "Privacy Policy",
            content: (
                <>
                    <p><strong>Data Collection:</strong> We collect basic information to process your orders and improve your experience.</p>
                    <p><strong>Security:</strong> Your data is protected with industry-standard encryption.</p>
                    <p><strong>Sharing:</strong> We never sell your personal data to third parties.</p>
                    <p>For full details, please contact our data protection officer.</p>
                </>
            )
        }
    };

    return (
        <footer>
            <div className="container">
                <div className="footer-grid">
                    {/* Column 1: Brand */}
                    <div className="footer-col">
                        <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'white' }}>NovaCart</h3>
                        <p>
                            Elevating your lifestyle with premium tech, fashion, and home essentials.
                            Quality you can trust, style you can feel.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <a href="https://instagram.com" target="_blank" rel="noreferrer" style={{ color: 'white', fontSize: '1.5rem' }}>
                                <FaInstagram />
                            </a>
                            <a href="https://twitter.com" target="_blank" rel="noreferrer" style={{ color: 'white', fontSize: '1.5rem' }}>
                                <FaTwitter />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noreferrer" style={{ color: 'white', fontSize: '1.5rem' }}>
                                <FaFacebook />
                            </a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div className="footer-col">
                        <h3>Quick Links</h3>
                        <ul className="footer-links">
                            <li><a href="/">Home</a></li>
                            <li><a href="/#shop">Shop</a></li>
                            <li><Link to="/cart">My Cart</Link></li>
                        </ul>
                    </div>

                    {/* Column 3: Customer Care */}
                    <div className="footer-col">
                        <h3>Customer Care</h3>
                        <ul className="footer-links">
                            <li>
                                <button onClick={() => openModal('shipping')} className="text-link-btn">
                                    Shipping Policy
                                </button>
                            </li>
                            {/* Returns & Exchanges removed as requested */}
                            <li>
                                <button onClick={() => openModal('faq')} className="text-link-btn">
                                    FAQ
                                </button>
                            </li>
                            <li>
                                <button onClick={() => openModal('privacy')} className="text-link-btn">
                                    Privacy Policy
                                </button>
                            </li>
                        </ul>
                    </div>

                    {/* Column 4: Newsletter */}
                    <div className="footer-col">
                        <h3>Stay Updated</h3>
                        <p>Subscribe to our newsletter for exclusive offers and new arrivals.</p>
                        <form className="newsletter-form" onSubmit={handleSubscribe}>
                            <input
                                type="email"
                                placeholder="Your email"
                                className="newsletter-input"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                            <button type="submit" className="btn-base btn-primary" style={{ padding: '0.8rem 1.2rem' }}>
                                &rarr;
                            </button>
                        </form>
                    </div>
                </div>

                <div className="footer-bottom">
                    <p>&copy; {new Date().getFullYear()} NovaCart. All rights reserved.</p>
                    <div style={{ display: 'flex', gap: '1rem', fontSize: '1.5rem' }}>
                        <FaCcVisa />
                        <FaCcMastercard />
                        <FaCcPaypal />
                    </div>
                </div>
            </div>

            {/* Modal Overlay */}
            {activeModal && (
                <div className="modal-overlay" onClick={closeModal}>
                    <div className="modal-content animate-fade-up" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={closeModal}>
                            <FaTimes />
                        </button>
                        <h2 style={{ marginBottom: '1.5rem', color: 'var(--primary-dark)' }}>
                            {modalContent[activeModal].title}
                        </h2>
                        <div className="modal-body">
                            {modalContent[activeModal].content}
                        </div>
                    </div>
                </div>
            )}
        </footer>
    );
};

export default Footer;