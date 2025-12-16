import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/products'; // Link to your backend API

// 1. ASYNC THUNK: Handles the API call and the Loading/Success/Failure cycle
export const fetchProducts = createAsyncThunk(
    'products/fetchProducts',
    async (params = {}) => {
        // Prepare search/filter query string
        const { keyword = '', category = '', minPrice = '', maxPrice = '' } = params;
        const queryString = new URLSearchParams({ keyword, category, minPrice, maxPrice }).toString();

        const response = await axios.get(`${BASE_URL}?${queryString} `);
        return response.data;
    }
);

export const fetchFeaturedProducts = createAsyncThunk(
    'products/fetchFeaturedProducts',
    async () => {
        const response = await axios.get(BASE_URL);
        return response.data;
    }
);

// 2. INITIAL STATE: Defines the state structure
const initialState = {
    products: [],
    featuredProducts: [],
    status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
    featuredStatus: 'idle',
    error: null,
};

// 3. SLICE: Defines the reducer logic
const productSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        // Synchronous reducers go here
    },
    extraReducers: (builder) => {
        builder
            // Filtered Products
            .addCase(fetchProducts.pending, (state) => {
                state.status = 'loading';
            })
            .addCase(fetchProducts.fulfilled, (state, action) => {
                state.status = 'succeeded';
                state.products = action.payload;
            })
            .addCase(fetchProducts.rejected, (state, action) => {
                state.status = 'failed';
                state.error = action.error.message;
            })
            // Featured Products
            .addCase(fetchFeaturedProducts.pending, (state) => {
                state.featuredStatus = 'loading';
            })
            .addCase(fetchFeaturedProducts.fulfilled, (state, action) => {
                state.featuredStatus = 'succeeded';
                // Filter for featured items here or in the component. 
                // Doing it here ensures state only holds what we need if we wanted, 
                // but keeping all allows flexibility. For now, just storing all.
                state.featuredProducts = action.payload.filter(p => p.isFeatured);
            })
            .addCase(fetchFeaturedProducts.rejected, (state) => {
                state.featuredStatus = 'failed';
            });
    },
});

export default productSlice.reducer;

// Selectors
export const selectAllProducts = (state) => state.products.products;
export const selectFeaturedProducts = (state) => state.products.featuredProducts;
export const selectProductsStatus = (state) => state.products.status;
export const selectProductsError = (state) => state.products.error;