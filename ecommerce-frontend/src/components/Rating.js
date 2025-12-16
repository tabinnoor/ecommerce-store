// src/components/Rating.js

import React from 'react';

// Simple placeholder for a star rating display
const Rating = ({ value, text }) => {
    return (
        <div className='rating' style={{ color: 'var(--brand-accent)', fontSize: '0.9rem', marginBottom: '5px' }}>
            <span style={{ fontWeight: 'bold' }}>★ {value}</span>
            <span style={{ color: 'var(--text-secondary)', marginLeft: '5px' }}>{text}</span>
        </div>
    );
};

export default Rating;