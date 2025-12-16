// src/App.js

import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeScreen from './screens/HomeScreen';
import CartScreen from './screens/CartScreen';
import CheckoutScreen from './screens/CheckoutScreen';
import ProductScreen from './screens/ProductScreen';
// NOTE: We will use a simple CSS approach for this CCP

function App() {
  return (
    <Router>
      <Header />
      {/* The main tag ensures the content is separated from the header/footer */}
      <main className="py-3">
        <Routes>
          {/* 1. Home Screen (Product List, Search, Filter) */}
          <Route path="/" element={<HomeScreen />} />

          {/* 2. Detailed Product View */}
          <Route path="/product/:id" element={<ProductScreen />} />

          {/* 3. Shopping Cart */}
          <Route path="/cart" element={<CartScreen />} />

          {/* 4. Checkout Process */}
          <Route path="/checkout" element={<CheckoutScreen />} />
        </Routes>
      </main>
      <Footer />
    </Router>
  );
}

export default App;