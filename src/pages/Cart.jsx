import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="cart-page section-padding container text-center">
        <h1 className="section-title">Your Cart</h1>
        <p className="empty-cart-msg">Your cart is currently empty.</p>
        <Link to="/shop">
          <Button>Start Shopping</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page section-padding">
      <div className="container">
        <h1 className="section-title">Your Cart</h1>
        
        <div className="cart-grid">
          <div className="cart-items">
            <div className="cart-header">
              <span>Product</span>
              <span>Price</span>
              <span>Quantity</span>
              <span>Total</span>
              <span></span>
            </div>
            
            {cart.map((item) => (
              <div key={`${item.id}-${item.size}`} className="cart-item">
                <div className="cart-product-info">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div>
                    <h3 className="cart-item-title">{item.name}</h3>
                    <p className="cart-item-size">Size: {item.size}</p>
                  </div>
                </div>
                
                <div className="cart-price">${item.price.toLocaleString()}</div>
                
                <div className="cart-quantity">
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.size, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="qty-val">{item.quantity}</span>
                  <button 
                    className="qty-btn"
                    onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
                
                <div className="cart-item-total">
                  ${(item.price * item.quantity).toLocaleString()}
                </div>
                
                <button 
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id, item.size)}
                  aria-label="Remove item"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
            
            <div className="continue-shopping">
              <Link to="/shop" className="back-link">
                <ArrowLeft size={16} /> Continue Shopping
              </Link>
            </div>
          </div>
          
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="summary-divider"></div>
            <div className="summary-row total">
              <span>Total</span>
              <span>${cartTotal.toLocaleString()}</span>
            </div>
            
            <Button 
              className="full-width-btn checkout-btn" 
              onClick={() => navigate('/checkout')}
            >
              Proceed to Checkout
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
