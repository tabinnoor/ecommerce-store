import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { fetchProducts, fetchFeaturedProducts, selectAllProducts, selectFeaturedProducts, selectProductsStatus, selectProductsError } from '../features/product/productSlice';
import ProductCard from '../components/ProductCard';
import FilterPanel from '../components/FilterPanel';
import SkeletonLoader from '../components/SkeletonLoader';
import Message from '../components/Message';
import { FaCheckCircle, FaTimes } from 'react-icons/fa';


const HomeScreen = () => {
    const dispatch = useDispatch();
    const location = useLocation();
    const navigate = useNavigate();
    const products = useSelector(selectAllProducts);
    const featuredProductsRaw = useSelector(selectFeaturedProducts);
    const productStatus = useSelector(selectProductsStatus);
    const error = useSelector(selectProductsError);
    const [searchParams, setSearchParams] = useState({});
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [orderId, setOrderId] = useState(null);

    useEffect(() => {
        dispatch(fetchFeaturedProducts());
    }, [dispatch]);

    useEffect(() => {
        dispatch(fetchProducts(searchParams));
    }, [dispatch, searchParams]);

    useEffect(() => {
        if (location.state && location.state.orderSuccess) {
            setShowSuccessModal(true);
            setOrderId(location.state.orderId);
            // Clear state so modal doesn't reappear on refresh
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    const handleSearchSubmit = (params) => {
        setSearchParams(params);
    };

    const closeSuccessModal = () => {
        setShowSuccessModal(false);
    };

    const featuredProducts = featuredProductsRaw ? featuredProductsRaw.slice(0, 3) : [];

    let content;

    if (productStatus === 'loading') {
        content = <SkeletonLoader count={8} />;
    } else if (productStatus === 'succeeded' && products.length > 0) {
        content = (
            <div className="product-grid animate-fade-up" style={{ animationDelay: '0.4s' }}>
                {products.map(product => (
                    <ProductCard key={product._id} product={product} />
                ))}
            </div>
        );
    } else if (productStatus === 'succeeded' && products.length === 0) {
        content = <Message variant="info">No products found matching your criteria.</Message>;
    } else if (productStatus === 'failed') {
        content = <Message variant="danger">Error loading products: {error}</Message>;
    }

    return (
        <div>
            {/* Cinematic Hero Section */}
            <div className="hero-wrapper">
                <div className="hero-content animate-fade-up">
                    <h1 className="hero-title">
                        Experience the <br />
                        <span className="text-gradient">Future of Shopping</span>
                    </h1>
                    <p className="hero-subtitle">
                        Curated collections of premium tech, fashion, and lifestyle essentials.
                        Designed for those who demand excellence.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                        <a href="#featured" className="btn-base btn-outline" style={{ padding: '1rem 2.5rem' }}>
                            Explore Collection
                        </a>
                        <a href="#shop" className="btn-base btn-primary" style={{ padding: '1rem 2.5rem', background: 'white', color: 'var(--primary)' }}>
                            Shop Now
                        </a>
                    </div>
                </div>

                {/* Decorative Floating Elements */}
                <div className="animate-float" style={{ position: 'absolute', top: '20%', right: '10%', width: '100px', height: '100px', background: 'rgba(255,255,255,0.1)', borderRadius: '50%', backdropFilter: 'blur(5px)' }}></div>
                <div className="animate-float" style={{ position: 'absolute', bottom: '15%', left: '5%', width: '150px', height: '150px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', backdropFilter: 'blur(5px)', animationDelay: '1s' }}></div>
            </div>

            <div className="container">
                {/* Featured Section */}
                <div id="featured" style={{ marginBottom: '5rem', scrollMarginTop: '100px' }}>
                    <h2 style={{ textAlign: 'center', marginBottom: '3rem' }} className="animate-fade-up">Featured Arrivals</h2>
                    <div className="product-grid animate-fade-up" style={{ animationDelay: '0.2s' }}>
                        {featuredProducts.length > 0 ? featuredProducts.map(product => (
                            <ProductCard key={product._id} product={product} />
                        )) : <SkeletonLoader count={3} />}
                    </div>
                </div>

                {/* Main Shop Layout */}
                <div id="shop" style={{ display: 'grid', gridTemplateColumns: '1fr 3fr', gap: '3rem', alignItems: 'start', scrollMarginTop: '100px' }}>
                    <div className="animate-fade-up" style={{ animationDelay: '0.3s' }}>
                        <FilterPanel onSubmit={handleSearchSubmit} />
                    </div>

                    <div className="product-listing">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                            <h2>All Products</h2>
                            <span style={{ color: 'var(--text-muted)' }}>Showing {products.length} results</span>
                        </div>
                        {content}
                    </div>
                </div>
            </div>

            {/* Order Success Modal */}
            {showSuccessModal && (
                <div className="modal-overlay" onClick={closeSuccessModal}>
                    <div className="modal-content animate-fade-up" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center', padding: '3rem' }}>
                        <button className="modal-close" onClick={closeSuccessModal}>
                            <FaTimes />
                        </button>
                        <FaCheckCircle style={{ fontSize: '4rem', color: 'var(--primary)', marginBottom: '1.5rem' }} />
                        <h2 style={{ marginBottom: '1rem', color: 'var(--primary-dark)' }}>Thank You!</h2>
                        <p style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Your order has been placed successfully.</p>
                        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Order ID: <strong>{orderId}</strong></p>
                        <button onClick={closeSuccessModal} className="btn-base btn-primary">
                            Continue Shopping
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default HomeScreen;