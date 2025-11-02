import React from "react";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaShare, FaMinus, FaPlus } from "react-icons/fa";
import "./Cart.css";

function Cart({ cartItems, updateQuantity, removeFromCart }) {
  const navigate = useNavigate();
  
  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: "My Shopping Cart",
        text: "Check out these products I found!",
        url: window.location.href,
      })
      .catch((error) => console.log("Error sharing", error));
    } else {
      alert("Web Share API not supported in your browser");
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="cart-container">
        <div className="container">
          <h1>Your Cart</h1>
          <div className="empty-cart">
            <p>Your cart is empty</p>
            <a href="/">Continue Shopping</a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-container">
      <div className="container">
        <h1>Your Cart ({cartItems.length} items)</h1>
        
        <div className="cart-content">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <div className="item-image">
                  <img src={item.img} alt={item.name} />
                </div>
                <div className="item-details">
                  <h3>{item.name}</h3>
                  <p className="item-category">{item.category}</p>
                  <p className="item-price">₹{item.price.toLocaleString("en-IN")}</p>
                </div>
                <div className="quantity-controls">
                  <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>
                    <FaMinus />
                  </button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>
                    <FaPlus />
                  </button>
                </div>
                <div className="item-total">
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary">
            <h2>Order Summary</h2>
            <div className="summary-line">
              <span>Subtotal:</span>
              <span>₹{totalPrice.toLocaleString("en-IN")}</span>
            </div>
            <div className="summary-line">
              <span>Shipping:</span>
              <span>₹99</span>
            </div>
            <div className="summary-line">
              <span>Tax:</span>
              <span>₹{(totalPrice * 0.18).toLocaleString("en-IN")}</span>
            </div>
            <div className="summary-line total">
              <span>Total:</span>
              <span>₹{(totalPrice + 99 + totalPrice * 0.18).toLocaleString("en-IN")}</span>
            </div>
            
            <div className="cart-actions">
              <button 
                className="checkout-btn" 
                onClick={() => navigate("/checkout")}
              >
                Proceed to Checkout
              </button>
              <button className="share-btn" onClick={handleShare}>
                <FaShare /> Share Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Cart;