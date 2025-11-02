// src/pages/Grocery.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Grocery.css";

function Grocery({ addToCart }) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Product Data
  const productData = {
    milk: [
      {
        id: 5,
        name: "Whole Milk",
        price: 159, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1563636619-e9143da7973b?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Fresh and healthy whole milk.",
        specs: ["1L Pack", "Rich in Calcium", "Farm Fresh"],
      },
      {
        id: 8,
        name: "Organic Milk",
        price: 239, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1542843137-8791a6904d14?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "100% organic milk for a healthy lifestyle.",
        specs: ["1L Pack", "No Preservatives", "Certified Organic"],
      },
    ],
    vegetables: [
      {
        id: 9,
        name: "Fresh Onions",
        price: 79, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Farm-fresh onions, full of flavor.",
        specs: ["1kg Pack", "Locally Grown", "Crisp & Fresh"],
      },
      {
        id: 11,
        name: "Broccoli",
        price: 103, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Rich in vitamins and minerals.",
        specs: ["500g Pack", "Green & Fresh", "Rich in Fiber"],
      },
      {
        id: 12,
        name: "Carrots",
        price: 71, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sweet and crunchy carrots.",
        specs: ["1kg Pack", "Vitamin A Rich", "Farm Fresh"],
      },
    ],
    fruits: [
      {
        id: 13,
        name: "Fresh Apples",
        price: 103, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1568702846914-96b305d2aaeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Crisp and juicy apples.",
        specs: ["1kg Pack", "Rich in Fiber", "Sweet & Fresh"],
      },
      {
        id: 14,
        name: "Bananas",
        price: 47, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Fresh bananas packed with energy.",
        specs: ["1 Dozen", "Potassium Rich", "Farm Fresh"],
      },
      {
        id: 15,
        name: "Oranges",
        price: 87, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1547514701-42782101795e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Juicy and tangy oranges.",
        specs: ["1kg Pack", "Vitamin C Rich", "Citrus Freshness"],
      },
      {
        id: 16,
        name: "Strawberries",
        price: 239, // Converted to rupees
        image:
          "https://images.unsplash.com/photo-1543528176-61b239494933?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        description: "Sweet and fresh strawberries.",
        specs: ["500g Pack", "Rich in Antioxidants", "Farm Fresh"],
      },
    ],
  };

  // Combine all products
  const allProducts = [
    ...productData.milk,
    ...productData.vegetables,
    ...productData.fruits,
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
    <div className="grocery">
      {/* Banner */}
      <div className="grocery-banner">
        <img
          src="https://images.unsplash.com/photo-1498837167922-ddd27525d352?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
          alt="Grocery Banner"
          className="grocery-banner-img"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/1200x400?text=Grocery+Banner";
          }}
        />
        <div className="grocery-banner-text">
          <h2>Fresh Groceries Delivered to Your Door</h2>
          <p>Get the best quality biscuits, milk, vegetables, and fruits at amazing prices!</p>
          <button className="grocery-banner-btn">Shop Now</button>
        </div>
      </div>

      <div className="grocery-products-section">
        <h2 className="grocery-section-title">Available Groceries</h2>
        <div className="grocery-product-grid">
          {allProducts.map((product) => (
            <div
              className="grocery-product-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="grocery-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="grocery-product-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x400?text=Grocery+Item";
                  }}
                />
              </div>
              <h4>{product.name}</h4>
              <div className="grocery-product-rating">⭐⭐⭐⭐</div>
              <div className="grocery-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </div>
              <button className="grocery-add-cart-btn">View Details</button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      
    </div>
  );
}

export default Grocery;