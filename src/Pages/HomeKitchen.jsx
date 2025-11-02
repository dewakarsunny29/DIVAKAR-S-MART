// HomeKitchen.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./HomeKitchen.css";

const HomeKitchen = ({ addToCart }) => {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Sample product data with prices in rupees
  const products = [
    {
      id: 3001,
      name: "Premium Coffee Maker",
      price: 12999,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
      description: "Brew perfect coffee every morning with ease.",
      specs: ["1.5L Capacity", "Auto Shut-off", "Stainless Steel"],
    },
    {
      id: 3002,
      name: "Non-Stick Cookware Set",
      price: 8999,
      rating: 4.5,
      image:
        "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
      description: "Premium cookware set for everyday cooking.",
      specs: ["6 Pieces", "Non-Stick Coating", "Dishwasher Safe"],
    },
    {
      id: 3003,
      name: "Smart Blender",
      price: 7999,
      rating: 4.7,
      image:
        "https://images.unsplash.com/photo-1570222094114-d054a817e56b?auto=format&fit=crop&w=600&q=80",
      description: "Blend smoothies, soups, and sauces effortlessly.",
      specs: ["1.2L Jar", "Multiple Speeds", "Easy Cleaning"],
    },
    {
      id: 3004,
      name: "Luxury Bedding Set",
      price: 2500,
      rating: 4.6,
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=600&q=80",
      description: "Luxurious bedding set for ultimate comfort.",
      specs: ["Queen Size", "100% Cotton", "Machine Washable"],
    },
    {
      id: 3005,
      name: "Air Purifier",
      price: 12999,
      rating: 4.4,
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=600&q=80",
      description: "Breathe clean air with our advanced air purifier.",
      specs: ["HEPA Filter", "3 Speed Settings", "Auto Mode"],
    },
    
  ];

  // Product Detail View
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
            <p className="detail-price">
              ₹{selectedProduct.price.toLocaleString("en-IN")}
            </p>
            <p>{selectedProduct.description}</p>
            <ul>
              {selectedProduct.specs.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
            <div className="buttons">
              <button
                className="add-to-cart-btn"
                onClick={() => {
                  addToCart(selectedProduct);
                  alert(`${selectedProduct.name} added to cart!`);
                }}
              >
                Add to Cart
              </button>
              <button
                className="buy-now-btn"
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

  // Default Product Grid
  return (
    <div className="home-kitchen">
      {/* Banner */}
      <div className="home-kitchen-banner">
        <img
          src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=1200&q=80"
          alt="Home & Kitchen Banner"
          className="home-kitchen-banner-img"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/1200x400?text=Home+Kitchen+Banner";
          }}
        />
        <div className="home-kitchen-banner-text">
          <h2>Transform Your Home & Kitchen</h2>
          <p>Discover premium quality products for your everyday needs. Up to 40% off on selected items.</p>
          <button className="home-kitchen-banner-btn">Shop Now</button>
        </div>
      </div>

      {/* Categories Section */}
      <div className="categories">
        <h2 className="home-kitchen-section-title">Shop by Category</h2>
        <div className="category-grid">
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80"
              alt="Home Decor"
            />
            <h3>Home Decor</h3>
          </div>
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80"
              alt="Cookware"
            />
            <h3>Cookware</h3>
          </div>
          <div className="category-item">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80"
              alt="Furniture"
            />
            <h3>Furniture</h3>
          </div>
        </div>
      </div>

      {/* Products Section */}
      <div className="home-kitchen-products-section">
        <h2 className="home-kitchen-section-title">Featured Products</h2>
        <div className="home-kitchen-product-grid">
          {products.map((product) => (
            <div
              className="home-kitchen-product-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="home-kitchen-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="home-kitchen-product-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x400?text=Product+Image";
                  }}
                />
                <div className="home-kitchen-product-badge">Sale</div>
              </div>
              <div className="home-kitchen-product-info">
                <div className="home-kitchen-product-rating">
                  {"★".repeat(Math.floor(product.rating))}
                  <span className="home-kitchen-rating-value">({product.rating})</span>
                </div>
                <h4>{product.name}</h4>
                <div className="home-kitchen-product-price">
                  ₹{product.price.toLocaleString("en-IN")}
                </div>
                <button className="home-kitchen-add-cart-btn">View Details</button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      
    </div>
  );
};

export default HomeKitchen;