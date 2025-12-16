// src/components/FilterPanel.js (New Sticky Filter Component)

import React, { useState } from 'react';


const categories = ['Electronics', 'Apparel', 'Books', 'Home Goods', 'Other'];

const FilterPanel = ({ onSubmit }) => {
    const [keyword, setKeyword] = useState('');
    const [category, setCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit({ keyword, category, minPrice, maxPrice });
    };

    const handleClear = () => {
        setKeyword('');
        setCategory('');
        setMinPrice('');
        setMaxPrice('');
        onSubmit({});
    };

    return (
        <div className="filter-panel" style={{ position: 'sticky', top: '100px', height: 'fit-content' }}>
            <h3 style={{ marginBottom: '1.5rem', color: 'var(--brand-primary)' }}>Filter & Search</h3>
            <form onSubmit={handleSubmit}>
                {/* Search Keyword */}
                <div className="form-group" style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Keyword Search</label>
                    <input
                        type="text"
                        placeholder="e.g., monitor, mouse"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                </div>

                {/* Price Range */}
                <div className="form-group" style={{ marginBottom: '1.5rem', borderTop: '1px solid #f0f0f0', paddingTop: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Price Range ($)</label>
                    <div style={{ display: 'flex', gap: '10px' }}>
                        <input
                            type="number"
                            placeholder="Min"
                            value={minPrice}
                            onChange={(e) => setMinPrice(e.target.value)}
                            style={{ width: '50%', marginBottom: 0 }}
                        />
                        <input
                            type="number"
                            placeholder="Max"
                            value={maxPrice}
                            onChange={(e) => setMaxPrice(e.target.value)}
                            style={{ width: '50%', marginBottom: 0 }}
                        />
                    </div>
                </div>

                {/* Category Selection */}
                <div className="form-group" style={{ marginBottom: '2rem', borderTop: '1px solid #f0f0f0', paddingTop: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '1rem', fontWeight: 600 }}>Category</label>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {categories.map(cat => (
                            <label key={cat} style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                                <input
                                    type="radio"
                                    name="category"
                                    value={cat}
                                    checked={category === cat}
                                    onChange={() => setCategory(cat)}
                                    style={{ width: 'auto', marginRight: '10px', marginBottom: 0 }}
                                />
                                {cat}
                            </label>
                        ))}
                    </div>
                </div>

                <button type="submit" className="btn-base btn-block btn-primary">
                    Apply Filters
                </button>
                <button type="button" onClick={handleClear} className="btn-base btn-block btn-link" style={{ marginTop: '10px' }}>
                    Clear Filters
                </button>
            </form>
        </div>
    );
};

export default FilterPanel;