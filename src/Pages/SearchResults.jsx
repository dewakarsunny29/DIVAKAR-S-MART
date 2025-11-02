import React from "react";
import { Link, useLocation } from "react-router-dom";
import { FaStar } from "react-icons/fa";

function ProductCard({ product, addToCart, currentUser, onRequireLogin }) {
  const productUrl = `/product/${encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, "-"))}`;
  
  const handleAddToCart = () => {
    if (!currentUser) {
      onRequireLogin();
      return;
    }
    addToCart(product);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="filled" />);
      } else {
        stars.push(<FaStar key={i} />);
      }
    }
    
    return stars;
  };

  return (
    <div className="product-card">
      <Link to={productUrl}>
        <div className="product-image">
          <img src={product.img} alt={product.name} />
          <div className="product-rating">
            {renderStars(product.rating)} {product.rating} <span>({product.reviews})</span>
          </div>
        </div>
        <h4>{product.name}</h4>
        <p className="product-category">{product.category}</p>
        <p>₹{product.price.toLocaleString("en-IN")}</p>
      </Link>
      <button onClick={handleAddToCart}>
        {currentUser ? "Add to Cart" : "Login to Add"}
      </button>
    </div>
  );
}

function SearchResults({ addToCart, allProducts, currentUser, onRequireLogin }) {
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const query = queryParams.get("q") || "";
  
  const lowerQuery = query.toLowerCase();

  // Filter products by name, category, or description
  const filteredProducts = allProducts.filter((p) =>
    p.name.toLowerCase().includes(lowerQuery) ||
    p.category.toLowerCase().includes(lowerQuery) ||
    (p.description && p.description.toLowerCase().includes(lowerQuery))
  );

  return (
    <div className="search-results-page">
      <div className="container">
        <div className="search-results-header">
          <h2>Search Results for "{query}"</h2>
          <p className="search-results-count">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </div>
        
        {filteredProducts.length === 0 ? (
          <div className="no-results">
            <p>No products found matching your search.</p>
            <p>Try searching with different keywords or browse our categories.</p>
          </div>
        ) : (
          <div className="products-grid">
            {filteredProducts.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                addToCart={addToCart}
                currentUser={currentUser}
                onRequireLogin={onRequireLogin}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default SearchResults;