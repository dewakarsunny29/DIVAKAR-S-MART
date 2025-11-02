import React, { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaStar, FaArrowLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Mobile.css";

const Mobile = ({ addToCart }) => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  // ✅ Product Data with unique IDs
  const products = [
    {
      id: 1001,
      name: "iPhone 14 Pro",
      slug: "iphone-14-pro",
      price: 99999,
      rating: 4.8,
      reviews: 1245,
      image: "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "The latest iPhone with A16 Bionic chip and Dynamic Island.",
      specs: ["6.1-inch Super Retina XDR", "48MP Camera", "iOS 16", "A16 Bionic Chip", "Dynamic Island"],
      category: "Mobile"
    },
    {
      id: 1002,
      name: "Samsung Galaxy S23",
      slug: "samsung-galaxy-s23",
      price: 89999,
      rating: 4.7,
      reviews: 987,
      image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Premium flagship with Snapdragon 8 Gen 2 and AMOLED display.",
      specs: ["6.8-inch AMOLED", "200MP Camera", "5000mAh Battery", "Snapdragon 8 Gen 2", "120Hz Refresh Rate"],
      category: "Mobile"
    },
    {
      id: 1003,
      name: "Google Pixel 7",
      slug: "google-pixel-7",
      price: 79999,
      rating: 4.6,
      reviews: 765,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "AI-powered smartphone with Google Tensor chip.",
      specs: ["6.3-inch OLED", "50MP Camera", "Android 13", "Google Tensor G2", "Face Unlock"],
      category: "Mobile"
    },
    {
      id: 1004,
      name: "Xiaomi 13 Pro",
      slug: "xiaomi-13-pro",
      price: 74999,
      rating: 4.4,
      reviews: 654,
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Flagship smartphone with Leica camera technology.",
      specs: ["6.7-inch AMOLED", "120W Fast Charging", "12GB RAM", "Leica Camera", "Snapdragon 8 Gen 2"],
      category: "Mobile"
    },
    {
      id: 1005,
      name: "Samsung Z Flip 4",
      slug: "samsung-z-flip-4",
      price: 99999,
      rating: 4.3,
      reviews: 543,
      image: "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1565849904461-04a58ad377e0?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Foldable smartphone with futuristic design.",
      specs: ["6.7-inch AMOLED", "Flex Mode", "3700mAh Battery", "Foldable Display", "IPX8 Water Resistance"],
      category: "Mobile"
    },
    {
      id: 1006,
      name: "Google Pixel 6a",
      slug: "google-pixel-6a",
      price: 44999,
      rating: 4.5,
      reviews: 432,
      image: "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Affordable Pixel with excellent camera.",
      specs: ["6.1-inch OLED", "12MP Camera", "Android 13", "Google Tensor", "5G Connectivity"],
      category: "Mobile"
    },
    {
      id: 1007,
      name: "Samsung A54",
      slug: "samsung-a54",
      price: 44999,
      rating: 4.1,
      reviews: 321,
      image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Mid-range phone with smooth AMOLED display.",
      specs: ["6.4-inch AMOLED", "5000mAh Battery", "Exynos 1380", "120Hz Display", "Quad Camera"],
      category: "Mobile"
    },
    {
      id: 1008,
      name: "Motorola Edge 30",
      slug: "motorola-edge-30",
      price: 49999,
      rating: 4.3,
      reviews: 210,
      image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      images: [
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1616348436168-de43ad0db179?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80&auto=format&fit=crop&w=500&q=60"
      ],
      description: "Sleek design with fast performance.",
      specs: ["6.5-inch OLED", "50MP Camera", "Snapdragon 778G+", "144Hz Refresh Rate", "68W Fast Charging"],
      category: "Mobile"
    },
  ];

  useEffect(() => {
    const query = searchParams.get('q');
    const productName = searchParams.get('product');

    if (productName) {
      const product = products.find(p => p.slug === productName || p.name.toLowerCase().replace(/\s+/g, '-') === productName);
      if (product) {
        setSelectedProduct(product);
        return;
      }
    }

    if (query) {
      const matchedProducts = products.filter(product =>
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
      );
      
      setSearchResults(matchedProducts);
      setIsSearching(true);
      
      if (matchedProducts.length === 1) {
        setSelectedProduct(matchedProducts[0]);
        setSearchParams({ product: matchedProducts[0].slug });
      }
    } else {
      setIsSearching(false);
      setSearchResults([]);
    }
  }, [searchParams]);

  const handleProductClick = (product) => {
    setSelectedProduct(product);
    setCurrentImageIndex(0);
    setSearchParams({ product: product.slug });
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (i <= Math.floor(rating)) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
        stars.push(<FaStar key={i} className="star filled" />);
      } else {
        stars.push(<FaStar key={i} className="star" />);
      }
    }
    return stars;
  };

  const nextImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === selectedProduct.images.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevImage = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? selectedProduct.images.length - 1 : prevIndex - 1
    );
  };

  const selectImage = (index) => {
    setCurrentImageIndex(index);
  };

  const handleBuyNow = (product) => {
    addToCart(product);
    navigate("/cart");
  };

  const getRelatedProducts = () => {
    if (!selectedProduct) return [];
    return products
      .filter(p => p.id !== selectedProduct.id)
      .slice(0, 4);
  };

  const handleBackToProducts = () => {
    setSelectedProduct(null);
    setSearchParams({});
  };

  if (selectedProduct) {
    const relatedProducts = getRelatedProducts();

    return (
      <div className="product-detail-container">
        <div className="container">
          <button className="back-button" onClick={handleBackToProducts}>
            <FaArrowLeft /> Back to Products
          </button>
          
          <div className="product-detail-content">
            <div className="product-detail-left">
              <div className="product-image-container">
                <img 
                  src={selectedProduct.images[currentImageIndex]} 
                  alt={selectedProduct.name} 
                  className="main-product-image"
                />
                {selectedProduct.images.length > 1 && (
                  <>
                    <div className="image-navigation">
                      <button className="nav-btn" onClick={prevImage}>
                        <FaChevronLeft />
                      </button>
                      <button className="nav-btn" onClick={nextImage}>
                        <FaChevronRight />
                      </button>
                    </div>
                    <div className="image-thumbnails">
                      {selectedProduct.images.map((img, index) => (
                        <img
                          key={index}
                          src={img}
                          alt={`${selectedProduct.name} view ${index + 1}`}
                          className={`thumbnail ${index === currentImageIndex ? 'active' : ''}`}
                          onClick={() => selectImage(index)}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            </div>
            <div className="product-detail-right">
              <h1>{selectedProduct.name}</h1>
              <div className="product-category">{selectedProduct.category}</div>
              <div className="product-rating-large">
                <div className="stars">
                  {renderStars(selectedProduct.rating)}
                </div>
                <span>{selectedProduct.rating} ({selectedProduct.reviews.toLocaleString()} reviews)</span>
              </div>
              <p className="product-price">₹{selectedProduct.price.toLocaleString("en-IN")}</p>
              
              <div className="product-description">
                <h3>Description</h3>
                <p>{selectedProduct.description}</p>
              </div>
              
              {selectedProduct.specs && selectedProduct.specs.length > 0 && (
                <div className="product-specs">
                  <h3>Specifications</h3>
                  <ul>
                    {selectedProduct.specs.map((s, i) => <li key={i}>{s}</li>)}
                  </ul>
                </div>
              )}
              
              <div className="product-detail-actions">
                <button className="add-to-cart-btn" onClick={() => addToCart(selectedProduct)}>Add to Cart</button>
                <button className="buy-now-btn" onClick={() => handleBuyNow(selectedProduct)}>Buy Now</button>
              </div>
            </div>
          </div>
          
          {relatedProducts.length > 0 && (
            <div className="related-products">
              <h2>Related Products</h2>
              <div className="product-grid">
                {relatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="product-card"
                    onClick={() => handleProductClick(product)}
                  >
                    <div className="product-image">
                      <img src={product.image} alt={product.name} />
                      <div className="product-badge">New</div>
                    </div>
                    <div className="product-info">
                      <div className="product-rating">
                        {renderStars(product.rating)} {product.rating}
                      </div>
                      <h3>{product.name}</h3>
                      <p className="price">
                        ₹{product.price.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  const displayProducts = isSearching ? searchResults : products;
  const searchQuery = searchParams.get('q');

  return (
    <div className="mobiles">
      <div className="banner">
        <div className="banner-content">
          <h1>Next Gen Mobile Technology</h1>
          <p>
            Discover the latest smartphones with cutting-edge features and
            exceptional performance.
          </p>
          <button className="shop-now-btn">Shop Now</button>
        </div>
        <div className="banner-image">
          <img
            src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
            alt="Latest smartphones"
          />
        </div>
      </div>

      <div className="products">
        <h2>
          {isSearching 
            ? `Search Results for "${searchQuery}"` 
            : 'Featured Smartphones'
          }
        </h2>
        
        {isSearching && searchResults.length === 0 ? (
          <div className="no-results">
            <p>No mobile products found for "{searchQuery}". Try a different search term.</p>
            <button 
              className="clear-search-btn"
              onClick={() => setSearchParams({})}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {displayProducts.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => handleProductClick(product)}
              >
                <div className="product-image">
                  <img src={product.image} alt={product.name} />
                  <div className="product-badge">New</div>
                </div>
                <div className="product-info">
                  <div className="product-rating">
                    {renderStars(product.rating)} {product.rating}
                  </div>
                  <h3>{product.name}</h3>
                  <p className="price">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Mobile;