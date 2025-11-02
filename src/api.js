// src/api.js
const API_URL = import.meta.env.VITE_API_URL;

export async function getData() {
  try {
    const res = await fetch(`${API_URL}/api/endpoint`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API fetch error:', err);
  }
}

// Auth functions
export async function registerUser(userData) {
  try {
    const res = await fetch(`${API_URL}/api/auth/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API register error:', err);
  }
}

export async function loginUser(userData) {
  try {
    const res = await fetch(`${API_URL}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API login error:', err);
  }
}

// Product functions
export async function getProducts() {
  try {
    const res = await fetch(`${API_URL}/api/products`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API get products error:', err);
  }
}

export async function getProductsByCategory(category) {
  try {
    const res = await fetch(`${API_URL}/api/products/category/${category}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API get products by category error:', err);
  }
}

export async function getProductById(id) {
  try {
    const res = await fetch(`${API_URL}/api/products/${id}`);
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API get product error:', err);
  }
}

export async function createProduct(productData) {
  try {
    const res = await fetch(`${API_URL}/api/products`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API create product error:', err);
  }
}

export async function updateProduct(id, productData) {
  try {
    const res = await fetch(`${API_URL}/api/products/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(productData)
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API update product error:', err);
  }
}

export async function deleteProduct(id) {
  try {
    const res = await fetch(`${API_URL}/api/products/${id}`, {
      method: 'DELETE'
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API delete product error:', err);
  }
}

// Cart functions
export async function getCart(token) {
  try {
    const res = await fetch(`${API_URL}/api/cart`, {
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API get cart error:', err);
  }
}

export async function addToCart(cartData, token) {
  try {
    const res = await fetch(`${API_URL}/api/cart/add`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(cartData)
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API add to cart error:', err);
  }
}

export async function updateCartItem(itemId, quantity, token) {
  try {
    const res = await fetch(`${API_URL}/api/cart/update/${itemId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify({ quantity })
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API update cart item error:', err);
  }
}

export async function removeFromCart(itemId, token) {
  try {
    const res = await fetch(`${API_URL}/api/cart/remove/${itemId}`, {
      method: 'DELETE',
      headers: { 'Authorization': `Bearer ${token}` }
    });
    if (!res.ok) throw new Error('Network response was not ok');
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('API remove from cart error:', err);
  }
}
