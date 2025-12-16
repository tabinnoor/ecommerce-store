// src/components/Loader.js

import React from 'react';

const Loader = () => {
    // Simple spinning animation or text for demonstration
    return (
        <div style={{ textAlign: 'center', padding: '20px' }}>
            <div className="spinner"></div> {/* Style this in index.css */}
            <p>Loading data...</p>
        </div>
    );
};

export default Loader;