// controllers/orderController.js

const Product = require('../models/Product');

/**
 * @desc    Submit a basic checkout request
 * @route   POST /api/orders
 * @access  Public
 */
const addOrderItems = async (req, res) => {
    try {
        const { orderItems, shippingAddress, paymentMethod, itemsPrice, totalPrice } = req.body;

        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({ message: 'No order items in checkout' });
        }

        // 1. --- Basic Validation & Inventory Check ---
        for (const item of orderItems) {
            const product = await Product.findById(item.productId);
            if (!product) {
                return res.status(404).json({ message: `Product not found: ${item.name}` });
            }
            if (product.countInStock < item.quantity) {
                // Return an error if stock is insufficient
                return res.status(400).json({
                    message: `Insufficient stock for ${item.name}. Available: ${product.countInStock}`
                });
            }
        }

        // 2. --- Simulated Order Creation ---
        // In a real system, you would write the order to the database (Order model) and decrement product inventory.

        // Returning a simulated success response
        res.status(201).json({
            message: 'Checkout Request Submitted Successfully (Simulated)',
            orderId: Date.now(), // Simulated Order ID
            submittedData: { shippingAddress, paymentMethod, itemsPrice, totalPrice }
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error during checkout process' });
    }
};

module.exports = {
    addOrderItems
};