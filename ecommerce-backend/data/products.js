// data/products.js

const products = [
    {
        name: 'Premium Wireless Headphones',
        description: 'Immersive sound with active noise cancellation and 30-hour battery life. Designed for audiophiles.',
        price: 299.99,
        category: 'Electronics',
        image: '/images/headphones.jpg',
        countInStock: 15,
        isFeatured: true,
    },
    {
        name: 'Sleek Smart Watch Series 7',
        description: 'Stay connected with health tracking, notifications, and a stunning retina display.',
        price: 399.00,
        category: 'Electronics',
        image: '/images/smartwatch.jpg',
        countInStock: 10,
        isFeatured: true,
    },
    {
        name: 'Professional DSLR Camera',
        description: 'Capture life in stunning detail with this 24MP full-frame DSLR camera. Lens included.',
        price: 1299.00,
        category: 'Electronics',
        image: '/images/camera.jpg',
        countInStock: 5,
        isFeatured: true,
    },
    {
        name: 'Urban Travel Backpack',
        description: 'Water-resistant, anti-theft design with dedicated laptop compartment. Perfect for daily commute.',
        price: 89.99,
        category: 'Apparel',
        image: '/images/backpack.jpg',
        countInStock: 20,
        isFeatured: false,
    },
    {
        name: 'Performance Running Sneakers',
        description: 'Lightweight, breathable, and responsive cushioning for your best run yet.',
        price: 119.50,
        category: 'Apparel',
        image: '/images/sneakers.jpg',
        countInStock: 12,
        isFeatured: false,
    },
    {
        name: 'Classic Aviator Sunglasses',
        description: 'Timeless design with polarized lenses for ultimate UV protection.',
        price: 149.00,
        category: 'Apparel',
        image: '/images/sunglasses.jpg',
        countInStock: 30,
        isFeatured: false,
    },
    {
        name: 'Modern Velvet Sofa',
        description: 'Luxurious velvet upholstery with a modern mid-century design. The centerpiece of any living room.',
        price: 899.00,
        category: 'Home Goods',
        image: '/images/sofa.jpg',
        countInStock: 3,
        isFeatured: true,
    },
    {
        name: 'Minimalist Desk Lamp',
        description: 'Adjustable LED brightness with a sleek, matte finish. Ideal for your workspace.',
        price: 45.00,
        category: 'Home Goods',
        image: '/images/lamp.jpg',
        countInStock: 25,
        isFeatured: false,
    }
];

module.exports = products;