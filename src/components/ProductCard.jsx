import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import './ProductCard.css';

const ProductCard = ({ product }) => {
  const { id, name, price, image, category } = product;

  return (
    <div className="product-card">
      <div className="product-image-container">
        <Link to={`/product/${id}`}>
          <img src={image} alt={name} className="product-image" />
        </Link>
        <button className="add-to-cart-btn" aria-label="Add to Cart">
          <ShoppingBag size={20} />
        </button>
      </div>
      <div className="product-info">
        <span className="product-category">{category}</span>
        <h3 className="product-title">
          <Link to={`/product/${id}`}>{name}</Link>
        </h3>
        <p className="product-price">${price.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default ProductCard;
