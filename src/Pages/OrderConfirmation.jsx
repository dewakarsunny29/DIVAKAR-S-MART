import React from "react";
import { Link } from "react-router-dom";
import { FaCheckCircle, FaShoppingBag } from "react-icons/fa";
import './OrderConfirmation.css';
function OrderConfirmation() {
  return (
    <div className="order-confirmation">
      <div className="container">
        <div className="confirmation-content">
          <FaCheckCircle className="success-icon" />
          <h1>Order Placed Successfully!</h1>
          <p>Your order has been confirmed and will be shipped soon.</p>
          <p>Order ID: #TM{Math.floor(Math.random() * 1000000)}</p>
          <p>Estimated Delivery: {new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString()}</p>
          
          <div className="confirmation-actions">
            <Link to="/" className="continue-shopping">
              <FaShoppingBag /> Continue Shopping
            </Link>
            <Link to="/orders" className="view-orders">
              View Order Details
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderConfirmation;