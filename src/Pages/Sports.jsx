// Sports.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Sports.css";

const Sports = ({ addToCart }) => {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sample product data with description & specs
  const products = [
    {
      id: 1,
      name: "Running Shoes",
      price: 89.99,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Lightweight and comfortable shoes for daily runs.",
      specs: ["Men & Women", "Breathable Material", "Shock Absorption"],
    },
    {
      id: 2,
      name: "Basketball",
      price: 49.99,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Durable basketball for indoor and outdoor games.",
      specs: ["Official Size", "High Grip", "Long Lasting"],
    },
    {
      id: 3,
      name: "Yoga Mat",
      price: 29.99,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Non-slip yoga mat for all types of exercises.",
      specs: ["Eco-friendly Material", "6mm Thick", "Lightweight"],
    },
    {
      id: 4,
      name: "Dumbbell Set",
      price: 129.99,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1576678927484-cc907957088c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Adjustable dumbbells for strength training at home.",
      specs: ["5-25 kg", "Compact Design", "Durable Coating"],
    },
    {
      id: 5,
      name: "Sports Bag",
      price: 59.99,
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      description: "Spacious bag for gym and outdoor sports gear.",
      specs: ["Multiple Compartments", "Water Resistant", "Adjustable Straps"],
    },
    
  ];

  // Product Detail Page
  if (selectedProduct) {
    return (
      <div className="product-detail">
        <button className="back-btn" onClick={() => setSelectedProduct(null)}>
          ← Back to Products
        </button>
        <div className="detail-container">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="detail-image"
          />
          <div className="detail-info">
            <h2>{selectedProduct.name}</h2>
            <p className="detail-price">${selectedProduct.price.toFixed(2)}</p>
            <p>{selectedProduct.description}</p>
            <ul>
              {selectedProduct.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <div className="buttons">
              <button
                className="add-to-cart-btn"
                onClick={() => addToCart(selectedProduct)}
              >
                Add to Cart
              </button>
              <button
                className="buy-now-btn"
                onClick={() =>
                  navigate("/checkout", { state: { product: selectedProduct } })
                }
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Default Product Grid
  return (
    <div className="sports">
      {/* Banner Section */}
      <div className="banner">
        <div className="banner-content">
          <h1>Elevate Your Game</h1>
          <p>
            Premium sports gear for athletes of all levels. Performance meets
            style in our latest collection.
          </p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
        <div className="banner-image">
          <img
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=1200&q=80"
            alt="Athlete running on track"
          />
        </div>
      </div>

      {/* Categories Section */}
      <div className="categories">
        <h2>Shop by Category</h2>
        <div className="category-grid">
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1536922246289-88c42f957773?auto=format&fit=crop&w=600&q=80"
              alt="Apparel"
            />
            <h3>Apparel</h3>
          </div>
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?auto=format&fit=crop&w=600&q=80"
              alt="Equipment"
            />
            <h3>Equipment</h3>
          </div>
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1599058917765-a780eda07a3e?auto=format&fit=crop&w=600&q=80"
              alt="Accessories"
            />
            <h3>Accessories</h3>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="products">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.map((product) => (
            <div
              key={product.id}
              className="product-card"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-badge">New</div>
              </div>
              <div className="product-info">
                <div className="product-rating">
                  {"★".repeat(Math.floor(product.rating))}
                  <span className="rating-value">{product.rating}</span>
                </div>
                <h3>{product.name}</h3>
                <p className="price">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      
    </div>
  );
};

export default Sports;
