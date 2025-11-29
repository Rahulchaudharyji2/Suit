import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/Button';
import './ProductDetails.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const product = products.find(p => p.id === parseInt(id));
  
  const [selectedSize, setSelectedSize] = useState('');

  if (!product) {
    return <div className="container section-padding text-center">Product not found</div>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert('Please select a size');
      return;
    }
    addToCart(product, selectedSize);
    // Optional: Show success message or navigate to cart
    alert('Added to cart!');
  };

  return (
    <div className="product-details-page section-padding">
      <div className="container">
        <div className="product-details-grid">
          <div className="product-gallery">
            <img src={product.image} alt={product.name} className="main-image" />
          </div>
          
          <div className="product-info-col">
            <span className="product-category-label">{product.category}</span>
            <h1 className="product-name">{product.name}</h1>
            <p className="product-price-lg">${product.price.toLocaleString()}</p>
            
            <p className="product-description">{product.description}</p>
            
            <div className="size-selector">
              <h3 className="selector-label">Size</h3>
              <div className="sizes-grid">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    className={`size-btn ${selectedSize === size ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="action-buttons">
              <Button onClick={handleAddToCart} className="full-width-btn">
                Add to Cart
              </Button>
            </div>
            
            <div className="product-meta">
              <p>Free shipping on all orders over $500</p>
              <p>30-day return policy</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
