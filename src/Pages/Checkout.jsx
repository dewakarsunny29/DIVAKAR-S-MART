import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FaArrowLeft, FaQrcode, FaPhone, FaGoogle, FaAmazon, FaPaypal, FaRupeeSign } from "react-icons/fa";
import QRCode from 'qrcode';
import './Checkout.css';

function Checkout({ cartItems, clearCart }) {
  const navigate = useNavigate();
  const [address, setAddress] = useState({
    fullName: "",
    mobile: "",
    pincode: "",
    address: "",
    locality: "",
    city: "",
    state: "",
    addressType: "home"
  });
  const [paymentMethod, setPaymentMethod] = useState("credit-card");
  const [emiOption, setEmiOption] = useState("");
  const [selectedUpiApp, setSelectedUpiApp] = useState("");
  const [showQrCodes, setShowQrCodes] = useState(false);
  const [qrCodeData, setQrCodeData] = useState({});

  const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 99;
  const total = subtotal + shipping;

  // Generate QR codes for products
  const generateQrCodes = async () => {
    const newQrData = {};
    
    for (const item of cartItems) {
      const upiUrl = generateUpiUrl(item);
      try {
        const qrCodeUrl = await QRCode.toDataURL(upiUrl, {
          width: 200,
          margin: 2,
          color: {
            dark: '#000000',
            light: '#FFFFFF'
          }
        });
        newQrData[item.id] = qrCodeUrl;
      } catch (err) {
        console.error('Error generating QR code:', err);
        newQrData[item.id] = null;
      }
    }
    
    setQrCodeData(newQrData);
    setShowQrCodes(true);
  };

  const generateUpiUrl = (product) => {
    const amount = product.price * product.quantity;
    return `upi://pay?pa=merchant@upi&pn=ShopEasy&am=${amount}&tn=Payment for ${encodeURIComponent(product.name)}&cu=INR`;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    clearCart();
    navigate("/order-confirmation");
  };

  const handleAddressChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  const upiApps = [
    { id: "phonepay", name: "PhonePe", icon: <FaPhone />, color: "#5F259F" },
    { id: "gpay", name: "Google Pay", icon: <FaGoogle />, color: "#4285F4" },
    { id: "amazonpay", name: "Amazon Pay", icon: <FaAmazon />, color: "#FF9900" },
    { id: "paytm", name: "Paytm", icon: <FaPaypal />, color: "#20336B" },
    { id: "bhim", name: "BHIM UPI", icon: <FaQrcode />, color: "#3B5998" }
  ];

  return (
    <div className="checkout-container">
      <div className="container">
        <Link to="/cart" className="back-link">
          <FaArrowLeft /> Back to Cart
        </Link>
        
        <h1>Checkout</h1>
        
        <div className="checkout-content">
          <div className="checkout-left">
            <div className="address-section">
              <h2>Delivery Address</h2>
              <form className="address-form">
                <div className="form-row">
                  <input 
                    type="text" 
                    name="fullName" 
                    placeholder="Full Name" 
                    value={address.fullName}
                    onChange={handleAddressChange}
                    required 
                  />
                  <input 
                    type="tel" 
                    name="mobile" 
                    placeholder="Mobile Number" 
                    value={address.mobile}
                    onChange={handleAddressChange}
                    required 
                  />
                </div>
                <div className="form-row">
                  <input 
                    type="text" 
                    name="pincode" 
                    placeholder="Pincode" 
                    value={address.pincode}
                    onChange={handleAddressChange}
                    required 
                  />
                  <input 
                    type="text" 
                    name="locality" 
                    placeholder="Locality" 
                    value={address.locality}
                    onChange={handleAddressChange}
                    required 
                  />
                </div>
                <textarea 
                  name="address" 
                  placeholder="Address (Area and Street)" 
                  value={address.address}
                  onChange={handleAddressChange}
                  required 
                />
                <div className="form-row">
                  <input 
                    type="text" 
                    name="city" 
                    placeholder="City/District/Town" 
                    value={address.city}
                    onChange={handleAddressChange}
                    required 
                  />
                  <input 
                    type="text" 
                    name="state" 
                    placeholder="State" 
                    value={address.state}
                    onChange={handleAddressChange}
                    required 
                  />
                </div>
                <div className="address-type">
                  <label>
                    <input 
                      type="radio" 
                      name="addressType" 
                      value="home" 
                      checked={address.addressType === "home"}
                      onChange={handleAddressChange}
                    />
                    Home
                  </label>
                  <label>
                    <input 
                      type="radio" 
                      name="addressType" 
                      value="work" 
                      checked={address.addressType === "work"}
                      onChange={handleAddressChange}
                    />
                    Work
                  </label>
                </div>
              </form>
            </div>

            <div className="payment-section">
              <h2>Payment Method</h2>
              <div className="payment-options">
                <label className={paymentMethod === "credit-card" ? "selected" : ""}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="credit-card" 
                    checked={paymentMethod === "credit-card"}
                    onChange={() => setPaymentMethod("credit-card")}
                  />
                  Credit/Debit Card
                </label>
                
                <label className={paymentMethod === "upi" ? "selected" : ""}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="upi" 
                    checked={paymentMethod === "upi"}
                    onChange={() => setPaymentMethod("upi")}
                  />
                  UPI
                </label>
                
                <label className={paymentMethod === "netbanking" ? "selected" : ""}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="netbanking" 
                    checked={paymentMethod === "netbanking"}
                    onChange={() => setPaymentMethod("netbanking")}
                  />
                  Net Banking
                </label>
                
                <label className={paymentMethod === "emi" ? "selected" : ""}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="emi" 
                    checked={paymentMethod === "emi"}
                    onChange={() => setPaymentMethod("emi")}
                  />
                  EMI
                </label>
                
                <label className={paymentMethod === "cod" ? "selected" : ""}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={paymentMethod === "cod"}
                    onChange={() => setPaymentMethod("cod")}
                  />
                  Cash on Delivery
                </label>
              </div>

              {paymentMethod === "emi" && (
                <div className="emi-options">
                  <h3>Choose EMI Option</h3>
                  <select value={emiOption} onChange={(e) => setEmiOption(e.target.value)}>
                    <option value="">Select EMI plan</option>
                    <option value="3months">3 months (No cost EMI)</option>
                    <option value="6months">6 months (No cost EMI)</option>
                    <option value="9months">9 months (No cost EMI)</option>
                    <option value="12months">12 months (No cost EMI)</option>
                  </select>
                </div>
              )}

              {paymentMethod === "credit-card" && (
                <div className="card-details">
                  <h3>Card Details</h3>
                  <input type="text" placeholder="Card Number" />
                  <div className="form-row">
                    <input type="text" placeholder="MM/YY" />
                    <input type="text" placeholder="CVV" />
                  </div>
                  <input type="text" placeholder="Cardholder Name" />
                </div>
              )}

              {paymentMethod === "upi" && (
                <div className="upi-details">
                  <h3>Choose UPI App</h3>
                  <div className="upi-apps">
                    {upiApps.map(app => (
                      <div 
                        key={app.id}
                        className={`upi-app ${selectedUpiApp === app.id ? 'selected' : ''}`}
                        onClick={() => setSelectedUpiApp(app.id)}
                      >
                        <div className="upi-app-icon" style={{ backgroundColor: app.color }}>
                          {app.icon}
                        </div>
                        <span>{app.name}</span>
                      </div>
                    ))}
                  </div>

                  {selectedUpiApp && (
                    <div className="upi-payment-options">
                      <div className="qr-buttons">
                        <button 
                          className="qr-code-btn primary"
                          onClick={generateQrCodes}
                        >
                          <FaQrcode /> Generate Individual QR Codes
                        </button>
                        <button 
                          className="qr-code-btn secondary"
                          onClick={() => setShowQrCodes(false)}
                        >
                          Hide QR Codes
                        </button>
                      </div>

                      {showQrCodes ? (
                        <div className="product-qr-codes">
                          <h4>Individual Product QR Codes</h4>
                          <p className="qr-instruction">Scan each QR code to pay for individual products</p>
                          
                          <div className="qr-codes-grid">
                            {cartItems.map(item => (
                              <div key={item.id} className="product-qr-item">
                                <div className="qr-code-container">
                                  {qrCodeData[item.id] ? (
                                    <img 
                                      src={qrCodeData[item.id]} 
                                      alt={`QR Code for ${item.name}`}
                                      className="qr-code-image"
                                    />
                                  ) : (
                                    <div className="qr-code-loading">
                                      <FaQrcode className="loading-icon" />
                                      <span>Generating...</span>
                                    </div>
                                  )}
                                  <div className="qr-amount">
                                    <FaRupeeSign /> {item.price * item.quantity}
                                  </div>
                                </div>
                                <div className="product-info">
                                  <h5>{item.name}</h5>
                                  <div className="product-details">
                                    <span className="quantity">Qty: {item.quantity}</span>
                                    <span className="price">₹{item.price} each</span>
                                  </div>
                                  <div className="product-total">
                                    Total: ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                          
                          <div className="total-section">
                            <div className="grand-total">
                              <span>Grand Total:</span>
                              <span>₹{total.toLocaleString("en-IN")}</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="upi-id-section">
                          <h4>Enter UPI ID</h4>
                          <input type="text" placeholder="yourname@upi" className="upi-input" />
                          <button className="verify-upi-btn">Verify UPI ID</button>
                          <p className="upi-note">Or generate QR codes for individual product payments</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="checkout-right">
            <div className="order-summary">
              <h2>Order Summary</h2>
              <div className="order-items">
                {cartItems.map(item => (
                  <div key={item.id} className="order-item">
                    <img src={item.image} alt={item.name} />
                    <div className="item-details">
                      <h4>{item.name}</h4>
                      <p>Quantity: {item.quantity}</p>
                      <p>₹{item.price} × {item.quantity}</p>
                    </div>
                    <span className="item-total">₹{(item.price * item.quantity).toLocaleString("en-IN")}</span>
                  </div>
                ))}
              </div>
              <div className="summary-item">
                <span>Subtotal ({cartItems.length} items)</span>
                <span>₹{subtotal.toLocaleString("en-IN")}</span>
              </div>
              <div className="summary-item">
                <span>Shipping</span>
                <span>{shipping === 0 ? "FREE" : `₹${shipping}`}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span>₹{total.toLocaleString("en-IN")}</span>
              </div>
              
              <button className="place-order-btn" onClick={handleSubmit}>
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;