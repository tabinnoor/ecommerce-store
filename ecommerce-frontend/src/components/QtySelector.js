import React from 'react';

const QtySelector = ({ quantity, countInStock, onChange }) => {
    const decrease = () => {
        if (quantity > 1) {
            onChange(quantity - 1);
        }
    };

    const increase = () => {
        if (quantity < countInStock) {
            onChange(quantity + 1);
        }
    };

    return (
        <div className="qty-selector">
            <button
                className="qty-btn"
                onClick={decrease}
                disabled={quantity <= 1}
            >
                -
            </button>
            <span className="qty-value">{quantity}</span>
            <button
                className="qty-btn"
                onClick={increase}
                disabled={quantity >= countInStock}
            >
                +
            </button>
        </div>
    );
};

export default QtySelector;
