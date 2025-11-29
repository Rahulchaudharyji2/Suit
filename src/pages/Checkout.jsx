import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './Checkout.css';

const Checkout = () => {
  const { cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardName: '',
    cardNumber: '',
    expDate: '',
    cvv: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate order processing
    setTimeout(() => {
      alert('Order placed successfully! Thank you for choosing LuxeSuits.');
      clearCart();
      window.location.href = '/';
    }, 1500);
  };

  return (
    <div className="checkout-page section-padding">
      <div className="container">
        <h1 className="section-title text-center">Checkout</h1>
        
        <div className="checkout-grid">
          <form className="checkout-form" onSubmit={handleSubmit}>
            <div className="form-section">
              <h2 className="form-title">Shipping Information</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" name="firstName" required onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" name="lastName" required onChange={handleChange} />
                </div>
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input type="email" name="email" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Address</label>
                <input type="text" name="address" required onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>City</label>
                  <input type="text" name="city" required onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>ZIP Code</label>
                  <input type="text" name="zip" required onChange={handleChange} />
                </div>
              </div>
            </div>
            
            <div className="form-section">
              <h2 className="form-title">Payment Details</h2>
              <div className="form-group">
                <label>Name on Card</label>
                <input type="text" name="cardName" required onChange={handleChange} />
              </div>
              <div className="form-group">
                <label>Card Number</label>
                <input type="text" name="cardNumber" placeholder="0000 0000 0000 0000" required onChange={handleChange} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Expiry Date</label>
                  <input type="text" name="expDate" placeholder="MM/YY" required onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input type="text" name="cvv" placeholder="123" required onChange={handleChange} />
                </div>
              </div>
            </div>
            
            <Button type="submit" className="full-width-btn place-order-btn">
              Place Order (${cartTotal.toLocaleString()})
            </Button>
          </form>
          
          <div className="order-summary-panel">
            <h3>Order Summary</h3>
            <p className="summary-text">Review your items in the cart before placing the order.</p>
            <div className="summary-total">
              <span>Total to Pay:</span>
              <span className="amount">${cartTotal.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
