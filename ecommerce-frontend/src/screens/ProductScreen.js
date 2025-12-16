import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import axios from 'axios';
import { addToCartOptimistic } from '../features/cart/cartSlice';
import Loader from '../components/Loader';
import Message from '../components/Message';
import QtySelector from '../components/QtySelector';

const ProductScreen = () => {
    const { id } = useParams();
    const dispatch = useDispatch();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [qty, setQty] = useState(1);

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const addToCartHandler = () => {
        dispatch(addToCartOptimistic({
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            countInStock: product.countInStock,
            quantity: Number(qty),
        }));
    };

    if (loading) return <Loader />;
    if (error) return <Message variant="danger">{error}</Message>;

    return (
        <div className="container" style={{ marginTop: '2rem' }}>
            <Link className="btn-base btn-outline" style={{ color: 'var(--text-main)', borderColor: 'var(--text-muted)', marginBottom: '2rem' }} to="/">
                &larr; Go Back
            </Link>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'start' }}>
                {/* Image Section */}
                <div className="animate-fade-up" style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-xl)', boxShadow: 'var(--shadow-lg)' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
                </div>

                {/* Details Section */}
                <div className="animate-fade-up" style={{ animationDelay: '0.2s' }}>
                    <h1 style={{ fontSize: '3rem', marginBottom: '1rem', lineHeight: '1.1' }}>{product.name}</h1>
                    <div style={{ fontSize: '2rem', color: 'var(--primary)', fontWeight: '800', marginBottom: '1.5rem' }}>
                        ${product.price}
                    </div>
                    <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: '1.8', marginBottom: '2.5rem' }}>
                        {product.description}
                    </p>

                    <div className="card-glass" style={{ padding: '2rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', borderBottom: '1px solid rgba(0,0,0,0.1)', paddingBottom: '1rem' }}>
                            <span style={{ fontWeight: '600' }}>Availability:</span>
                            <span style={{ color: product.countInStock > 0 ? 'var(--accent)' : '#ef4444', fontWeight: 'bold' }}>
                                {product.countInStock > 0 ? 'In Stock' : 'Out of Stock'}
                            </span>
                        </div>

                        {product.countInStock > 0 && (
                            <div style={{ marginBottom: '2rem' }}>
                                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600' }}>Quantity</label>
                                <QtySelector
                                    quantity={qty}
                                    countInStock={product.countInStock}
                                    onChange={setQty}
                                />
                            </div>
                        )}

                        <button
                            className="btn-base btn-block btn-primary"
                            onClick={addToCartHandler}
                            disabled={product.countInStock === 0}
                            style={{ fontSize: '1.1rem', padding: '1rem' }}
                        >
                            {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductScreen;
