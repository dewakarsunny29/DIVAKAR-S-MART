// src/pages/Toys.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Toys.css";

function Toys({ addToCart }) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- Toys Data ---
  const products = [
    {
      id: 6001,
      name: "Lego Building Set",
      price: 2499,
      image: "https://images.unsplash.com/photo-1587654780291-39c9404d746b?auto=format&fit=crop&w=400&q=80",
      description: "Creative building blocks for kids to develop motor skills and creativity.",
      specs: ["Ages 6-12", "500+ pieces", "Educational"],
    },
    {
      id: 6002,
      name: "Remote Control Car",
      price: 1999,
      image: "https://images.unsplash.com/photo-1535478044878-3ed83d5456ef?auto=format&fit=crop&w=400&q=80",
      description: "High-speed RC car with realistic features and long battery life.",
      specs: ["2.4GHz remote", "30 min playtime", "LED lights"],
    },
    {
      id: 6003,
      name: "Barbie Dreamhouse",
      price: 5999,
      image: "https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=400&q=80",
      description: "Multi-level dollhouse with furniture and accessories included.",
      specs: ["3 floors", "10+ accessories", "Elevator"],
    },
    {
      id: 6004,
      name: "Educational Robot",
      price: 3499,
      image: "https://images.unsplash.com/photo-1589254065878-42c9da997008?auto=format&fit=crop&w=400&q=80",
      description: "Interactive robot that teaches coding basics to children.",
      specs: ["STEM learning", "App controlled", "Voice interaction"],
    },
  
  ];

  // --- If product is clicked → Show Details ---
  if (selectedProduct) {
    return (
      <div className="toys-product-detail">
        <button className="toys-back-btn" onClick={() => setSelectedProduct(null)}>
          ← Back to Toys
        </button>

        <div className="toys-detail-container">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="toys-detail-image"
          />
          <div className="toys-detail-info">
            <h2>{selectedProduct.name}</h2>
            <p className="toys-detail-price">
              ₹{selectedProduct.price.toLocaleString("en-IN")}
            </p>
            <p>{selectedProduct.description}</p>
            <ul className="toys-specs-list">
              {selectedProduct.specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
            <div className="toys-detail-buttons">
              <button
                className="toys-add-to-cart-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`${selectedProduct.name} added to cart!`);
                }}
              >
                Add to Cart
              </button>
              <button
                className="toys-buy-now-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  navigate("/cart");
                }}
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // --- Default → Show Toys Grid ---
  return (
    <div className="toys-page">
      {/* Banner */}
      <div className="toys-banner">
        <div className="toys-banner-content">
          <h1>Fun & Learning for Every Age</h1>
          <p>Discover toys that inspire creativity, learning, and endless fun</p>
          <button className="toys-banner-btn">Shop Now</button>
        </div>
        <div className="toys-banner-image">
          <img
            src="https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?auto=format&fit=crop&w=1200&q=80"
            alt="Toys Banner"
          />
        </div>
      </div>

      {/* Products */}
      <div className="toys-products-section">
        <h2 className="toys-section-title">Popular Toys</h2>
        <div className="toys-product-grid">
          {products.map((product) => (
            <div
              className="toys-product-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="toys-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="toys-product-image"
                />
                <div className="toys-product-badge">New</div>
              </div>
              <div className="toys-product-info">
                <h3>{product.name}</h3>
                <div className="toys-product-rating">
                  {"★".repeat(4)}<span className="toys-rating-value">4.0</span>
                </div>
                <div className="toys-product-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </div>
                <button className="toys-view-details-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      
    </div>
  );
}

export default Toys;