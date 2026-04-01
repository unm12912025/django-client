/**
 * Landing Page Component
 * Main e-commerce page with product listing
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import ProductCard from '../components/ProductCard';
import { productAPI, dummyProducts } from '../services/api';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  
  // State for products
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Cart state
  const [cart, setCart] = useState([]);
  
  // Toast notification state
  const [toast, setToast] = useState({ show: false, message: '' });

  // Check authentication on mount
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    // Load cart from localStorage
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    // Fetch products
    fetchProducts();
  }, [navigate]);

  // Fetch products from API
  const fetchProducts = async () => {
    setIsLoading(true);
    try {
      // Try to fetch from API first
      const response = await productAPI.getProducts();
      const productsData = response.data;
      setProducts(productsData);
      setFilteredProducts(productsData);
    } catch (error) {
      console.log('Using dummy data - API not available');
      // Use dummy data if API fails
      setProducts(dummyProducts);
      setFilteredProducts(dummyProducts);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle search
  const handleSearch = (query) => {
    setSearchQuery(query);
    
    if (!query.trim()) {
      setFilteredProducts(products);
      return;
    }

    const filtered = products.filter(product =>
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredProducts(filtered);
  };

  // Show toast notification
  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast({ show: false, message: '' });
    }, 3000);
  };

  // Handle add to cart
  const handleAddToCart = (product) => {
    setCart(prevCart => {
      // Check if product already in cart
      const existingItem = prevCart.find(item => item.id === product.id);
      
      let newCart;
      if (existingItem) {
        // Update quantity if already in cart
        newCart = prevCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        // Add new item to cart
        newCart = [...prevCart, { ...product, quantity: 1 }];
      }
      
      // Save to localStorage
      localStorage.setItem('cart', JSON.stringify(newCart));
      return newCart;
    });

    showToast(`${product.name} added to cart!`);
  };

  // Calculate total cart items
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Scroll to products section
  const scrollToProducts = () => {
    const productsSection = document.getElementById('products');
    if (productsSection) {
      productsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="landing-container">
      {/* Toast Notification */}
      {toast.show && (
        <div className="toast success">
          {toast.message}
        </div>
      )}

      {/* Navbar */}
      <Navbar 
        cartCount={cartCount} 
        onSearch={handleSearch}
        searchValue={searchQuery}
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Welcome to ShopEase</h1>
          <p>Discover amazing products at unbeatable prices</p>
          <button className="hero-cta" onClick={scrollToProducts}>
            Shop Now
          </button>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="products-section">
        <div className="section-header">
          <h2>Featured Products</h2>
          <p>Handpicked items just for you</p>
        </div>

        {/* Loading State */}
        {isLoading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p className="loading-text">Loading products...</p>
          </div>
        ) : (
          <>
            {/* Search Results Info */}
            {searchQuery && (
              <div className="search-container">
                <p style={{ textAlign: 'center', color: '#718096', marginBottom: '20px' }}>
                  Found {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} for "{searchQuery}"
                </p>
              </div>
            )}

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="products-grid">
                {filteredProducts.map(product => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={handleAddToCart}
                  />
                ))}
              </div>
            ) : (
              <div className="no-results">
                <h3>No products found</h3>
                <p>Try adjusting your search terms</p>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
};

export default LandingPage;
