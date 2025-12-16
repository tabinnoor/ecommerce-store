// src/components/SkeletonLoader.js

import React from 'react';

const SkeletonLoader = ({ count = 4 }) => {
    const skeletonArray = Array.from({ length: count });

    return (
        <div className="product-grid">
            {skeletonArray.map((_, index) => (
                <div key={index} className="product-card" style={{ height: '400px', padding: '1.5rem', opacity: 0.8 }}>
                    {/* Placeholder for Image */}
                    <div className="skeleton-loader-line" style={{ height: '200px', marginBottom: '1rem', borderRadius: '8px' }}></div>
                    {/* Placeholder for Title */}
                    <div className="skeleton-loader-line" style={{ height: '20px', width: '80%', marginBottom: '10px' }}></div>
                    {/* Placeholder for Price */}
                    <div className="skeleton-loader-line" style={{ height: '15px', width: '50%', marginBottom: '20px' }}></div>
                    {/* Placeholder for Button */}
                    <div className="skeleton-loader-line" style={{ height: '40px', borderRadius: '50px' }}></div>
                </div>
            ))}
        </div>
    );
};

export default SkeletonLoader;