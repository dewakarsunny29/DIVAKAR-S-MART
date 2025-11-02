import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaStar, FaShoppingCart, FaArrowLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import allProducts from "../data/products";
import "./ProductDetail.css";

function ProductDetail({ addToCart }) {
  const navigate = useNavigate();
  const { id } = useParams();
  const productName = decodeURIComponent(id);
  const product = allProducts.find((p) => p.name.toLowerCase().replace(/\s+/g, "-") === productName.toLowerCase());

  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentImageIndex(0);
  }, [productName]);

  if (!product) {
    return (
      <div className="product-detail">
        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> Back
        </button>
        <div className="product-not-found">
          <h2>Product not found</h2>
          <p>Please select a product from the home page.</p>
        </div>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    navigate("/cart");
  };

  const productImages = product.images || [product.img];
  const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const stars = [];
    for (let i = 0; i < 5; i++) {
      stars.push(
        <FaStar key={i} className={i < fullStars ? "star filled" : "star"} />
      );
    }
    return stars;
  };

  const relatedProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="product-detail">
      <button className="back-button" onClick={() => navigate(-1)}>
        <FaArrowLeft /> Back
      </button>

      <div className="product-detail-container">
        <div className="product-detail-left">
          <div className="product-detail-image">
            <img src={productImages[currentImageIndex]} alt={product.name} />
            {productImages.length > 1 && (
              <div className="image-nav">
                <button className="nav-btn left" onClick={prevImage}><FaChevronLeft /></button>
                <button className="nav-btn right" onClick={nextImage}><FaChevronRight /></button>
              </div>
            )}
          </div>
          {productImages.length > 1 && (
            <div className="product-thumbnails">
              {productImages.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`${product.name} view ${idx + 1}`}
                  className={idx === currentImageIndex ? "active" : ""}
                  onClick={() => setCurrentImageIndex(idx)}
                />
              ))}
            </div>
          )}
        </div>

        <div className="product-detail-right">
          <h1>{product.name}</h1>
          <div className="product-rating">
            <div className="stars">{renderStars(product.rating)}</div>
            <span>{product.rating.toFixed(1)} ({product.reviews.toLocaleString()} reviews)</span>
          </div>

          <div className="product-price">
            <span className="current-price">₹{product.price.toLocaleString("en-IN")}</span>
            {product.originalPrice && <span className="original-price">₹{product.originalPrice.toLocaleString("en-IN")}</span>}
            {product.discount && <span className="discount">{product.discount}% off</span>}
          </div>

          <div className="product-description">
            <p>{product.description}</p>
          </div>

          {product.specs && product.specs.length > 0 && (
            <div className="product-specifications">
              <h3>Specifications</h3>
              <ul>
                {product.specs.map((spec, idx) => (
                  <li key={idx}>{spec}</li>
                ))}
              </ul>
            </div>
          )}

          <div className="product-actions">
            <button className="add-to-cart-btn" onClick={() => addToCart(product)}>
              <FaShoppingCart /> Add to Cart
            </button>
            <button className="buy-now-btn" onClick={handleAddToCart}>
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 && (
        <div className="related-products">
          <h2>Related Products</h2>
          <div className="related-products-list">
            {relatedProducts.map((p) => (
              <div key={p.id} className="related-product-item" onClick={() => navigate(`/product/${encodeURIComponent(p.name.toLowerCase().replace(/\s+/g, "-"))}`)}>
                <img src={p.img} alt={p.name} />
                <h4>{p.name}</h4>
                <p>₹{p.price.toLocaleString("en-IN")}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default ProductDetail;
