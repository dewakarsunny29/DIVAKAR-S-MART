import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import "./Fashion.css";

function Fashion({ addToCart }) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const productsRef = useRef(null);

  const fashionProducts = [
    {
      id: 4,
      name: "Running Shoes",
      price: 3999,
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      category: "Fashion",
      description: "Lightweight shoes designed for comfort and speed.",
      specs: ["Breathable material", "Durable sole", "Stylish look"],
      rating: 4.3,
      reviews: 312
    },
    {
      id: 7,
      name: "Backpack",
      price: 1999,
      img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62",
      category: "Fashion",
      description: "Stylish and durable backpack for everyday use.",
      specs: ["Water resistant", "Multiple pockets", "Comfort straps"],
      rating: 4.4,
      reviews: 267
    },
    {
      id: 201,
      name: "Men's Casual Shirt",
      price: 1999,
      img: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10",
      category: "Fashion",
      description: "100% Cotton formal casual shirt.",
      specs: ["Cotton", "Slim fit", "Trendy"],
      rating: 4.1,
      reviews: 178
    },
    {
      id: 202,
      name: "Women's Dress",
      price: 2999,
      img: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5",
      category: "Fashion",
      description: "Elegant evening dress for special occasions.",
      specs: ["Elegant", "Evening Wear", "Comfortable"],
      rating: 4.5,
      reviews: 223
    },
    {
      id: 203,
      name: "Leather Jacket",
      price: 5999,
      img: "https://images.unsplash.com/photo-1551028719-00167b16eac5",
      category: "Fashion",
      description: "Genuine leather jacket for men.",
      specs: ["Genuine Leather", "Classic Look", "Warm"],
      rating: 4.4,
      reviews: 145
    },
    {
      id: 204,
      name: "Women's Handbag",
      price: 2499,
      img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
      category: "Fashion",
      description: "Stylish handbag for everyday use.",
      specs: ["Genuine Leather", "Multiple compartments", "Adjustable strap"],
      rating: 4.5,
      reviews: 203
    },
    {
      id: 205,
      name: "Men's Watch",
      price: 4999,
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      category: "Fashion",
      description: "Elegant watch for men with premium finish.",
      specs: ["Stainless Steel", "Water Resistant", "Chronograph"],
      rating: 4.4,
      reviews: 156
    },
    {
      id: 206,
      name: "Women's High Heels",
      price: 2999,
      img: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2",
      category: "Fashion",
      description: "Comfortable high heels for formal occasions.",
      specs: ["Cushioned insoles", "Stable heel", "Premium material"],
      rating: 4.2,
      reviews: 178
    },
    {
      id: 207,
      name: "Men's Formal Suit",
      price: 7999,
      img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea",
      category: "Fashion",
      description: "Premium formal suit for men.",
      specs: ["Wrinkle-resistant", "Perfect fit", "Premium fabric"],
      rating: 4.6,
      reviews: 95
    },
    {
      id: 208,
      name: "Women's Jeans",
      price: 1799,
      img: "https://images.unsplash.com/photo-1542272604-787c3835535d",
      category: "Fashion",
      description: "Comfortable and stylish jeans for women.",
      specs: ["Stretch denim", "Comfort fit", "Modern style"],
      rating: 4.0,
      reviews: 267
    },
    {
      id: 209,
      name: "Sunglasses",
      price: 1499,
      img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
      category: "Fashion",
      description: "UV protected sunglasses with stylish design.",
      specs: ["UV Protection", "Polarized", "Lightweight"],
      rating: 4.1,
      reviews: 142
    },
    {
      id: 210,
      name: "Men's Sports T-Shirt",
      price: 999,
      img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
      category: "Fashion",
      description: "Breathable sports t-shirt for men.",
      specs: ["Moisture-wicking", "Quick dry", "Comfortable fit"],
      rating: 4.3,
      reviews: 189
    }
  ];

  const categories = [
    "All",
    "Men's Fashion",
    "Women's Fashion",
    "Footwear",
    "Accessories"
  ];

  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = selectedCategory === "All" 
    ? fashionProducts 
    : fashionProducts.filter(product => {
        if (selectedCategory === "Men's Fashion") return product.name.includes("Men's");
        if (selectedCategory === "Women's Fashion") return product.name.includes("Women's");
        if (selectedCategory === "Footwear") return product.name.includes("Shoes") || product.name.includes("Heels");
        if (selectedCategory === "Accessories") return product.name.includes("Watch") || product.name.includes("Sunglasses") || product.name.includes("Handbag");
        return true;
      });

  // Back to top functionality
  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToProducts = () => {
    if (productsRef.current) {
      productsRef.current.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="fashion-page">
      {/* Fashion Banner */}
      <div className="fashion-banner">
        <div className="banner-content">
          <h1>Fashion Collection</h1>
          <p>Discover the latest trends and styles for every occasion</p>
          <button className="explore-btn" onClick={scrollToProducts}>
            Explore Collection
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="category-filter">
        <div className="container">
          <h2>Shop by Category</h2>
          <div className="category-buttons">
            {categories.map(category => (
              <button
                key={category}
                className={selectedCategory === category ? "active" : ""}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="fashion-products" ref={productsRef}>
        <div className="container">
          <h2>{selectedCategory} Products</h2>
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="fashion-product-card">
                {/* Fixed: Using product name in URL instead of ID */}
                <Link to={`/product/${encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, "-"))}`}>
                  <div className="product-image">
                    <img src={product.img} alt={product.name} />
                    <div className="product-rating">
                      <span>⭐ {product.rating}</span>
                      <span>({product.reviews})</span>
                    </div>
                  </div>
                  <div className="product-info">
                    <h3>{product.name}</h3>
                    <p className="product-price">₹{product.price.toLocaleString('en-IN')}</p>
                  </div>
                </Link>
                <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button className="back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}

export default Fashion;