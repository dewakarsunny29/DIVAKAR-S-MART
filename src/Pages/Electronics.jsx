import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch, FaStar } from "react-icons/fa";
import "./Electronics.css";

function Electronics({ addToCart }) {
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const electronicsProducts = [
    {
      id: 10,
      name: "Smartphone",
      price: 69999,
      img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
      category: "Electronics",
      description: "Latest smartphone with advanced features and high-resolution camera.",
      specs: ["6.5 inch display", "128GB storage", "5G capable", "48MP camera"],
      rating: 4.7,
      reviews: 345
    },
    
    {
      id: 12,
      name: "Laptop",
      price: 99999,
      img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=400&q=80",
      description: "Powerful laptop for work and gaming.",
      category: "Electronics",
      rating: 4.5,
      reviews: 412
    },

   
    {
      id: 15,
      name: "Gaming Console",
      price: 49999,
      img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?auto=format&fit=crop&w=400&q=80",
      description: "Next-gen console for immersive gaming.",
      category: "Electronics",
      rating: 4.8,
      reviews: 301
    },
    {
      id: 16,
      name: "Tablet",
      price: 39999,
      img: "https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=400&q=80",
      description: "Portable tablet for entertainment and work.",
      category: "Electronics",
      rating: 4.3,
      reviews: 134
    },
    {
      id: 17,
      name: "Wireless Earbuds",
      price: 12999,
      img: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=400&q=80",
      description: "Premium earbuds with crystal-clear sound.",
      category: "Electronics",
      rating: 4.2,
      reviews: 289
    },
    {
      id: 18,
      name: "Drone",
      price: 34999,
      img: "https://images.unsplash.com/photo-1507582020474-9a35b7d455d9?auto=format&fit=crop&w=400&q=80",
      description: "High-performance drone with 4K camera.",
      category: "Electronics",
      rating: 4.5,
      reviews: 98
    },
    {
      id: 1,
      name: "SmartWatch",
      price: 2999,
      img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      category: "Electronics",
      description: "Track your fitness, calls and notifications with ease.",
      specs: ["Premium design", "1-year warranty", "Water resistant"],
      rating: 4.3,
      reviews: 124
    },
   
    {
      id: 20,
      name: "Headphones",
      price: 1499,
      img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      category: "Electronics",
      description: "Crystal clear sound with deep bass and long battery life.",
      specs: ["Noise cancellation", "Wireless", "Comfortable fit"],
      rating: 4.1,
      reviews: 223
    },
    {
      id: 21,
      name: "Laptop Pro",
      price: 45999,
      img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853",
      category: "Electronics",
      description: "Powerful laptop for work and gaming.",
      specs: ["Intel i5/i7", "8GB RAM", "512GB SSD"],
      rating: 4.4,
      reviews: 176
    },
    {
      id: 23,
      name: "Camera",
      price: 10999,
      img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      category: "Electronics",
      description: "Capture vivid memories with high-resolution photos.",
      specs: ["20MP sensor", "HD video", "Flash"],
      rating: 4.2,
      reviews: 145
    },
   
    {
      id: 27,
      name: "4K Smart TV",
      price: 34999,
      img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1",
      category: "Electronics",
      description: "55-inch 4K Ultra HD Smart TV with HDR.",
      specs: ["Smart HDR", "55-inch", "Ultra HD"],
      rating: 4.6,
      reviews: 112
    },
    
    {
      id: 29,
      name: "Bluetooth Speaker",
      price: 4999,
      img: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1",
      category: "Electronics",
      description: "Portable Bluetooth speaker with 20W output.",
      specs: ["20W Output", "Wireless", "Portable"],
      rating: 4.2,
      reviews: 156
    },

    
  ];

  // Filter products based on search query
  const filteredProducts = electronicsProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const handleSearch = () => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return;

    const matchedProduct = electronicsProducts.find(
      (p) => p.name.toLowerCase().replace(/\s+/g, "-") === query.replace(/\s+/g, "-")
    );

    if (matchedProduct) {
      navigate(`/product/${encodeURIComponent(matchedProduct.name.toLowerCase().replace(/\s+/g, "-"))}`);
    } else {
      alert("Product not found in Electronics");
    }
  };

  // Function to render star ratings
  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;
    
    for (let i = 1; i <= 5; i++) {
      if (i <= fullStars) {
        stars.push(<FaStar key={i} className="filled" />);
      } else if (i === fullStars + 1 && hasHalfStar) {
        stars.push(<FaStar key={i} className="filled" />);
      } else {
        stars.push(<FaStar key={i} />);
      }
    }
    
    return stars;
  };

  // --- Electronics Banner ---
  const ElectronicsBanner = () => (
    <div className="electronics-banner">
      <img
        src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
        alt="Electronics Banner"
        className="electronics-banner-img"
      />
      <div className="electronics-banner-text">
        <h2>Latest Electronics Collection</h2>
        <p>Upgrade your gadgets with the newest technology</p>
      </div>
    </div>
  );

  return (
    <div className="electronics-page">
      {/* Banner */}
      <ElectronicsBanner />

      {/* Search Bar */}
      <div className="electronics-search-container">
        <div className="container">
          <div className="electronics-search-bar">
            <input
              type="text"
              placeholder="Search electronics products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            />
            <button className="electronics-search-btn" onClick={handleSearch}>
              <FaSearch />
            </button>
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="electronics-products-section">
        <div className="container">
          <h2 className="electronics-section-title">
            {searchQuery ? `Search Results for "${searchQuery}"` : "Top Electronics"}
          </h2>
          <div className="electronics-product-grid">
            {filteredProducts.map((product) => {
              const productUrl = `/product/${encodeURIComponent(product.name.toLowerCase().replace(/\s+/g, "-"))}`;
              
              return (
                <div key={product.id} className="electronics-product-card">
                  <Link to={productUrl}>
                    <div className="electronics-product-image">
                      <img src={product.img} alt={product.name} />
                      <div className="electronics-product-rating">
                        {renderStars(product.rating)} {product.rating} <span>({product.reviews})</span>
                      </div>
                    </div>
                    <div className="electronics-product-info">
                      <h4>{product.name}</h4>
                      <p className="electronics-product-price">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </Link>
                  <button
                    className="electronics-add-to-cart-btn"
                    onClick={() => addToCart(product)}
                  >
                    Add to Cart
                  </button>
                </div>
              );
            })}
          </div>
          
          {filteredProducts.length === 0 && (
            <div className="electronics-no-results">
              <p>No electronics products found matching your search.</p>
            </div>
          )}
        </div>
      </div>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button className="electronics-back-to-top" onClick={scrollToTop}>
          ↑
        </button>
      )}
    </div>
  );
}

export default Electronics;