import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Cart from './pages/Cart';
import { Toaster } from 'react-hot-toast';
import './index.css'

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  // Fetch products from API
  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data));
  }, []);

  // Add or Remove Toggle
  const toggleCart = (product) => {
    const isExist = cart.find(item => item.id === product.id);
    if (isExist) {
      setCart(cart.filter(item => item.id !== product.id));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // Update Quantity
  const updateQty = (id, delta) => {
    setCart(cart.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  return (
    <Router>
      <Toaster position="bottom-right" toastOptions={{ className: 'font-sans font-medium rounded-2xl shadow-xl' }} />
      <Navbar cartCount={cart.length} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-12">
        <Routes>
          <Route path="/" element={<Home products={products} cart={cart} toggleCart={toggleCart} />} />
          <Route path="/cart" element={<Cart cart={cart} toggleCart={toggleCart} updateQty={updateQty} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;