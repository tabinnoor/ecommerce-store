// routes/productRoutes.js

const express = require('express');
const { getProducts, getProductById } = require('../controllers/productController');
const router = express.Router();

// Define the API endpoints
router.route('/').get(getProducts);         // GET /api/products
router.route('/:id').get(getProductById);   // GET /api/products/:id

module.exports = router;