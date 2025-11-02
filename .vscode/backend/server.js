const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = process.env.PORT || 3000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// In-memory data stores (replace with proper database in production)
let users = [];
let products = [
  { id: 1, name: 'Product 1', price: 19.99, description: 'Description 1' },
  { id: 2, name: 'Product 2', price: 29.99, description: 'Description 2' },
  { id: 3, name: 'Product 3', price: 39.99, description: 'Description 3' }
];
let carts = [];

// Middleware
app.use(cors());
app.use(express.json());

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access token required' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid or expired token' });
    }
    req.user = user;
    next();
  });
};

// Routes

// Auth routes
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    // Check if user already exists
    const existingUser = users.find(user => user.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);
    
    // Create user
    const user = {
      id: users.length + 1,
      username,
      email,
      password: hashedPassword
    };
    
    users.push(user);
    
    // Generate token
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET);
    
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error creating user' });
  }
});

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Find user
    const user = users.find(user => user.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Check password
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }
    
    // Generate token
    const token = jwt.sign({ userId: user.id, email: user.email }, JWT_SECRET);
    
    res.json({
      message: 'Login successful',
      token,
      user: { id: user.id, username: user.username, email: user.email }
    });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in' });
  }
});

// Product routes
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/products/:id', (req, res) => {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  res.json(product);
});

// Cart routes
app.get('/api/cart', authenticateToken, (req, res) => {
  const userCart = carts.find(cart => cart.userId === req.user.userId);
  res.json(userCart ? userCart.items : []);
});

app.post('/api/cart', authenticateToken, (req, res) => {
  const { productId, quantity } = req.body;
  
  // Find product
  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: 'Product not found' });
  }
  
  // Find user's cart
  let userCart = carts.find(cart => cart.userId === req.user.userId);
  
  if (!userCart) {
    // Create new cart
    userCart = {
      userId: req.user.userId,
      items: []
    };
    carts.push(userCart);
  }
  
  // Check if product already in cart
  const existingItem = userCart.items.find(item => item.productId === productId);
  
  if (existingItem) {
    // Update quantity
    existingItem.quantity += quantity || 1;
  } else {
    // Add new item
    userCart.items.push({
      productId,
      quantity: quantity || 1,
      name: product.name,
      price: product.price
    });
  }
  
  res.json({ message: 'Product added to cart', cart: userCart.items });
});

app.delete('/api/cart/:productId', authenticateToken, (req, res) => {
  const userCart = carts.find(cart => cart.userId === req.user.userId);
  
  if (!userCart) {
    return res.status(404).json({ message: 'Cart not found' });
  }
  
  // Remove item from cart
  userCart.items = userCart.items.filter(item => item.productId !== parseInt(req.params.productId));
  
  res.json({ message: 'Product removed from cart', cart: userCart.items });
});

// Basic route for testing
app.get('/', (req, res) => {
  res.json({ message: 'Backend server is running!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});