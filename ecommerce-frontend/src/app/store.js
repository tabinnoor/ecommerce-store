// src/app/store.js (FINALIZED)

import { configureStore } from '@reduxjs/toolkit';
import productReducer from '../features/product/productSlice'; // Import product reducer
import cartReducer from '../features/cart/cartSlice';       // Import cart reducer

const store = configureStore({
    reducer: {
        products: productReducer, // Map the products slice
        cart: cartReducer,        // Map the cart slice
    },
});

export default store;