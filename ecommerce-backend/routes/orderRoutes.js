// routes/orderRoutes.js

const express = require('express');
const { addOrderItems } = require('../controllers/orderController');
const router = express.Router();

// Route for submitting the final order: POST /api/orders
router.route('/').post(addOrderItems);

module.exports = router;