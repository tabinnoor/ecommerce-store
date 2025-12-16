// server.js (in ecommerce-backend/)

const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const cors = require('cors');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

// Load environment variables from .env file
dotenv.config();

// Create Express app
const app = express();

// Middleware
app.use(cors());
app.use(express.json()); // To allow parsing JSON body from requests

// --- Database Connection ---
const connectDB = async () => {
    try {
        // Use the MONGO_URI from the .env file
        await mongoose.connect(process.env.MONGO_URI);
        console.log('MongoDB Connected Successfully!');
    } catch (error) {
        console.error('MongoDB Connection Failed:', error.message);
        process.exit(1);
    }
};

// Connect to the database
connectDB();

// --- Basic Route ---
app.get('/', (req, res) => {
    res.send('E-commerce API is running...');
});

app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);

// Port listening
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
    console.log(`Access the API at http://localhost:${PORT}`);
});