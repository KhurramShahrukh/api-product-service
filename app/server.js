// Load environment variables
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const app = express();
const PORT = process.env.PORT || 3002;

// Middleware
if (process.env.HELMET_ENABLED !== 'false') {
  app.use(helmet());
}

// CORS configuration
const corsOptions = {
  origin: process.env.CORS_ORIGIN || '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  credentials: true
};
app.use(cors(corsOptions));

// Logging configuration
const logFormat = process.env.NODE_ENV === 'production' ? 'combined' : 'dev';
app.use(morgan(logFormat));

app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// In-memory storage for demo purposes
let products = [
  { id: 1, name: 'Laptop', price: 999.99, category: 'Electronics', stock: 50 },
  { id: 2, name: 'Smartphone', price: 599.99, category: 'Electronics', stock: 100 },
  { id: 3, name: 'Coffee Mug', price: 12.99, category: 'Home', stock: 200 },
  { id: 4, name: 'Running Shoes', price: 89.99, category: 'Sports', stock: 75 }
];

let nextId = 5;

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    service: 'Product Service',
    timestamp: new Date().toISOString(),
    productCount: products.length
  });
});

// Get all products
app.get('/', (req, res) => {
  const { category, minPrice, maxPrice, inStock } = req.query;
  
  let filteredProducts = [...products];
  
  // Filter by category
  if (category) {
    filteredProducts = filteredProducts.filter(p => 
      p.category.toLowerCase() === category.toLowerCase()
    );
  }
  
  // Filter by price range
  if (minPrice) {
    filteredProducts = filteredProducts.filter(p => p.price >= parseFloat(minPrice));
  }
  
  if (maxPrice) {
    filteredProducts = filteredProducts.filter(p => p.price <= parseFloat(maxPrice));
  }
  
  // Filter by stock availability
  if (inStock === 'true') {
    filteredProducts = filteredProducts.filter(p => p.stock > 0);
  }
  
  res.json({
    message: 'Products retrieved successfully',
    count: filteredProducts.length,
    filters: { category, minPrice, maxPrice, inStock },
    products: filteredProducts
  });
});

// Get product by ID
app.get('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find(p => p.id === id);
  
  if (!product) {
    return res.status(404).json({
      error: 'Product not found',
      message: `Product with ID ${id} does not exist`
    });
  }
  
  res.json({
    message: 'Product retrieved successfully',
    product: product
  });
});

// Create new product
app.post('/', (req, res) => {
  const { name, price, category, stock = 0 } = req.body;
  
  if (!name || !price || !category) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name, price, and category are required'
    });
  }
  
  if (price < 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Price must be a positive number'
    });
  }
  
  if (stock < 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Stock must be a non-negative number'
    });
  }
  
  const newProduct = {
    id: nextId++,
    name,
    price: parseFloat(price),
    category,
    stock: parseInt(stock),
    createdAt: new Date().toISOString()
  };
  
  products.push(newProduct);
  
  res.status(201).json({
    message: 'Product created successfully',
    product: newProduct
  });
});

// Update product
app.put('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      error: 'Product not found',
      message: `Product with ID ${id} does not exist`
    });
  }
  
  const { name, price, category, stock } = req.body;
  const updatedProduct = {
    ...products[productIndex],
    ...(name && { name }),
    ...(price && { price: parseFloat(price) }),
    ...(category && { category }),
    ...(stock !== undefined && { stock: parseInt(stock) }),
    updatedAt: new Date().toISOString()
  };
  
  products[productIndex] = updatedProduct;
  
  res.json({
    message: 'Product updated successfully',
    product: updatedProduct
  });
});

// Delete product
app.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      error: 'Product not found',
      message: `Product with ID ${id} does not exist`
    });
  }
  
  const deletedProduct = products.splice(productIndex, 1)[0];
  
  res.json({
    message: 'Product deleted successfully',
    product: deletedProduct
  });
});

// Update stock
app.patch('/:id/stock', (req, res) => {
  const id = parseInt(req.params.id);
  const { quantity, operation = 'add' } = req.body;
  
  if (!quantity || typeof quantity !== 'number') {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Quantity must be a number'
    });
  }
  
  const productIndex = products.findIndex(p => p.id === id);
  
  if (productIndex === -1) {
    return res.status(404).json({
      error: 'Product not found',
      message: `Product with ID ${id} does not exist`
    });
  }
  
  const product = products[productIndex];
  let newStock;
  
  if (operation === 'add') {
    newStock = product.stock + quantity;
  } else if (operation === 'subtract') {
    newStock = product.stock - quantity;
    if (newStock < 0) {
      return res.status(400).json({
        error: 'Insufficient stock',
        message: `Cannot subtract ${quantity} from current stock of ${product.stock}`
      });
    }
  } else {
    return res.status(400).json({
      error: 'Invalid operation',
      message: 'Operation must be either "add" or "subtract"'
    });
  }
  
  product.stock = newStock;
  product.updatedAt = new Date().toISOString();
  
  res.json({
    message: 'Stock updated successfully',
    product: product
  });
});

// Get categories
app.get('/categories/list', (req, res) => {
  const categories = [...new Set(products.map(p => p.category))];
  
  res.json({
    message: 'Categories retrieved successfully',
    count: categories.length,
    categories: categories
  });
});

// Search products
app.get('/search/:query', (req, res) => {
  const query = req.params.query.toLowerCase();
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(query) ||
    product.category.toLowerCase().includes(query)
  );
  
  res.json({
    message: 'Search completed',
    query: query,
    count: filteredProducts.length,
    products: filteredProducts
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({
    error: 'Route not found',
    message: `The route ${req.originalUrl} does not exist in Product Service`
  });
});

// Error handler
app.use((error, req, res, next) => {
  console.error('Product Service Error:', error);
  res.status(500).json({
    error: 'Internal Product Service Error',
    message: error.message
  });
});

// Graceful shutdown handling
process.on('SIGTERM', () => {
  console.log('SIGTERM received. Shutting down gracefully...');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT received. Shutting down gracefully...');
  process.exit(0);
});

app.listen(PORT, () => {
  console.log(`📦 Product Service running on port ${PORT}`);
  console.log(`📊 Total products: ${products.length}`);
  console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔒 Helmet enabled: ${process.env.HELMET_ENABLED !== 'false'}`);
  console.log(`🌐 CORS origin: ${process.env.CORS_ORIGIN || '*'}`);
});
