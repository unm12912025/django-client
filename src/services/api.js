/**
 * API Service Configuration
 * Centralized Axios instance with base configuration
 */

import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: 'http://localhost:8000', // Django backend URL
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle 401 Unauthorized errors
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  signup: (userData) => api.post('/api/signup/', userData),
  login: (credentials) => api.post('/api/login/', credentials),
};

// Products API calls
export const productAPI = {
  getProducts: () => api.get('/api/products/'),
  getProduct: (id) => api.get(`/api/products/${id}/`),
};

// Sample/Dummy data for development when API is not available
export const dummyProducts = [
  {
    id: 1,
    name: 'Wireless Bluetooth Headphones',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
    description: 'Premium wireless headphones with noise cancellation',
    category: 'Electronics',
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    price: 249.99,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
    description: 'Advanced fitness tracking and health monitoring',
    category: 'Electronics',
  },
  {
    id: 3,
    name: 'Minimalist Backpack',
    price: 59.99,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
    description: 'Water-resistant laptop backpack with USB charging port',
    category: 'Accessories',
  },
  {
    id: 4,
    name: 'Running Sneakers',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
    description: 'Lightweight running shoes with cushioned sole',
    category: 'Footwear',
  },
  {
    id: 5,
    name: 'Stylish Sunglasses',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=400&h=300&fit=crop',
    description: 'UV protection polarized sunglasses',
    category: 'Accessories',
  },
  {
    id: 6,
    name: 'Leather Wallet',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop',
    description: 'Genuine leather bifold wallet with RFID blocking',
    category: 'Accessories',
  },
  {
    id: 7,
    name: 'Portable Speaker',
    price: 69.99,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
    description: 'Waterproof Bluetooth speaker with 360° sound',
    category: 'Electronics',
  },
  {
    id: 8,
    name: 'Yoga Mat',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop',
    description: 'Non-slip exercise yoga mat with carrying strap',
    category: 'Fitness',
  },
];

export default api;
