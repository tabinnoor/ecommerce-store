// src/features/cart/cartSlice.js

import { createSlice } from '@reduxjs/toolkit';

// Utility functions to ensure cart state persists on page refresh
const loadCartFromStorage = () => {
    try {
        const serializedCart = localStorage.getItem('cartItems');
        return serializedCart ? JSON.parse(serializedCart) : [];
    } catch (e) {
        return [];
    }
};

const saveCartToStorage = (cartItems) => {
    try {
        const serializedCart = JSON.stringify(cartItems);
        localStorage.setItem('cartItems', serializedCart);
    } catch (e) {
        console.error("Could not save cart to storage", e);
    }
};

const initialState = {
    cartItems: loadCartFromStorage(),
    error: null,
};

const cartSlice = createSlice({
    name: 'cart',
    initialState,
    reducers: {
        // --- Optimistic Update for Adding to Cart ---
        addToCartOptimistic(state, action) {
            const { productId, name, price, image, quantity = 1, countInStock } = action.payload;

            const existingItem = state.cartItems.find(item => item.productId === productId);

            if (existingItem) {
                // Check stock before increasing quantity
                if (existingItem.quantity + quantity > countInStock) {
                    state.error = `Only ${countInStock} of ${name} are in stock.`;
                } else {
                    existingItem.quantity += quantity;
                    state.error = null;
                }
            } else {
                if (quantity > countInStock) {
                    state.error = `Only ${countInStock} of ${name} are in stock.`;
                } else {
                    state.cartItems.push({ productId, name, price, image, quantity, countInStock });
                    state.error = null;
                }
            }
            saveCartToStorage(state.cartItems);
        },

        removeFromCart(state, action) {
            state.cartItems = state.cartItems.filter(item => item.productId !== action.payload.productId);
            saveCartToStorage(state.cartItems);
            state.error = null;
        },

        updateCartQuantity(state, action) {
            const { productId, quantity } = action.payload;
            const item = state.cartItems.find(i => i.productId === productId);

            if (item) {
                const newQuantity = Math.max(1, quantity);
                if (newQuantity <= item.countInStock) {
                    item.quantity = newQuantity;
                    state.error = null;
                    saveCartToStorage(state.cartItems);
                } else {
                    state.error = `Cannot set quantity to ${newQuantity}. Only ${item.countInStock} available.`;
                }
            }
        },

        clearCart(state) {
            state.cartItems = [];
            localStorage.removeItem('cartItems');
            state.error = null;
        }
    }
});

export const {
    addToCartOptimistic,
    removeFromCart,
    updateCartQuantity,
    clearCart
} = cartSlice.actions;

export default cartSlice.reducer;

// Selectors
export const selectCartItems = (state) => state.cart.cartItems;
export const selectCartTotal = (state) =>
    state.cart.cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0).toFixed(2);
export const selectCartError = (state) => state.cart.error;