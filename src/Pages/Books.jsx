// src/pages/Books.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Books.css";

function Books({ addToCart }) {
  const navigate = useNavigate();
  const [selectedProduct, setSelectedProduct] = useState(null);

  // --- Books Data ---
  const products = [
    {
      id: 4001,
      name: "The Great Gatsby",
      price: 1299,
      image:
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80",
      description: "A classic novel by F. Scott Fitzgerald.",
      specs: ["Author: F. Scott Fitzgerald", "Genre: Fiction", "Pages: 180"],
    },
    {
      id: 4002,
      name: "Harry Potter",
      price: 2500,
      image:
        "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?auto=format&fit=crop&w=400&q=80",
      description: "The magical journey of Harry Potter.",
      specs: ["Author: J.K. Rowling", "Fantasy Series", "7 Volumes"],
    },
    {
      id: 4003,
      name: "Educated",
      price: 1850,
      image:
        "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80",
      description: "A memoir by Tara Westover.",
      specs: ["Genre: Memoir", "Publisher: Random House", "Pages: 334"],
    },
    {
      id: 4004,
      name: "1984",
      price: 1099,
      image:
        "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=400&q=80",
      description: "Dystopian novel by George Orwell.",
      specs: ["Genre: Dystopian", "Published: 1949", "Pages: 328"],
    },
    {
      id: 4005,
      name: "Wings of Fire",
      price: 1149,
      image:
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=400&q=80",
      description: "Autobiography of Dr. A.P.J. Abdul Kalam.",
      specs: ["Inspirational", "India's Missile Man", "Pages: 180"],
    },
    {
      id: 4006,
      name: "Think and Grow Rich",
      price: 999,
      image:
        "https://images.unsplash.com/photo-1558901357-ca41e027e43a?auto=format&fit=crop&w=400&q=80",
      description: "Classic self-help book by Napoleon Hill.",
      specs: ["Success Principles", "Published: 1937", "Pages: 238"],
    },
    {
      id: 4007,
      name: "Rich Dad Poor Dad",
      price: 1375,
      image:
        "https://images.unsplash.com/photo-1553729459-efe14ef6055d?auto=format&fit=crop&w=400&q=80",
      description: "Personal finance book by Robert Kiyosaki.",
      specs: ["Finance & Investing", "Best Seller", "Pages: 336"],
    },
    {
      id: 4008,
      name: "Sapiens",
      price: 2100,
      image:
        "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=400&q=80",
      description: "A Brief History of Humankind by Yuval Noah Harari.",
      specs: ["History & Anthropology", "Global Bestseller", "Pages: 498"],
    },
  ];

  // --- If product is clicked → Show Details ---
  if (selectedProduct) {
    return (
      <div className="product-detail">
        <button className="back-btn" onClick={() => setSelectedProduct(null)}>
          ← Back to Books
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
              {selectedProduct.specs.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
            <div className="buttons">
              <button
                className="add-to-cart-btn"
                onClick={() => {
                  addToCart(selectedProduct); // ✅ updates navbar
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

  // --- Default → Show Books Grid ---
  return (
    <div className="books">
      {/* Banner */}
      <div className="books-banner">
        <img
          src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=80"
          alt="Books Banner"
          className="books-banner-img"
          onError={(e) => {
            e.target.src =
              "https://via.placeholder.com/1200x400?text=Books+Banner";
          }}
        />
        <div className="books-banner-text">
          <h2>Discover Your Next Read</h2>
          <p>Find bestsellers, novels, and educational books</p>
          <button className="books-banner-btn">Explore Books</button>
        </div>
      </div>

      {/* Products */}
      <div className="books-products-section">
        <h2 className="books-section-title">Books Collection</h2>
        <div className="books-product-grid">
          {products.map((product) => (
            <div
              className="books-product-card"
              key={product.id}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="books-image-container">
                <img
                  src={product.image}
                  alt={product.name}
                  className="books-product-image"
                  onError={(e) => {
                    e.target.src =
                      "https://via.placeholder.com/400x500?text=Book+Image";
                  }}
                />
              </div>
              <h4>{product.name}</h4>
              <div className="books-product-rating">⭐⭐⭐⭐</div>
              <div className="books-product-price">
                ₹{product.price.toLocaleString("en-IN")}
              </div>
              <button className="books-add-cart-btn">View Details</button>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      
    </div>
  );
}

export default Books;