import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { addToCartOptimistic } from '../features/cart/cartSlice';
import Rating from './Rating';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();

    const handleAddToCart = (e) => {
        e.preventDefault();
        if (product.countInStock === 0) return;

        dispatch(addToCartOptimistic({
            productId: product._id,
            name: product.name,
            price: product.price,
            image: product.image,
            countInStock: product.countInStock,
            quantity: 1,
        }));
    };

    return (
        <div className="product-card">
            <Link to={`/product/${product._id}`}>
                <div className="product-image-container">
                    <img src={product.image} alt={product.name} />
                </div>
                <div className="product-details">
                    <h3 className="product-name">{product.name}</h3>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                        <div className="product-price">${product.price.toFixed(2)}</div>
                        <Rating value={4.5} text="" />
                    </div>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', margin: '0.5rem 0 1rem', lineHeight: '1.4' }}>
                        {product.description.substring(0, 60)}...
                    </p>

                    <button
                        className={`btn-base btn-block ${product.countInStock > 0 ? 'btn-primary' : 'btn-outline'}`}
                        onClick={handleAddToCart}
                        disabled={product.countInStock === 0}
                        style={{ marginTop: 'auto' }}
                    >
                        {product.countInStock > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                </div>
            </Link>
        </div>
    );
};

export default ProductCard;