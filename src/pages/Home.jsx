import React from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import ProductCard from '../components/ProductCard';
import './Home.css';

const featuredProducts = [
  {
    id: 1,
    name: "The Royal Navy Bespoke",
    price: 1299,
    category: "Suits",
    image: "https://images.unsplash.com/photo-1594938298603-c8148c472f96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Midnight Black Tuxedo",
    price: 1599,
    category: "Tuxedos",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 3,
    name: "Charcoal Grey Executive",
    price: 899,
    category: "Suits",
    image: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 4,
    name: "Italian Wool Blazer",
    price: 599,
    category: "Blazers",
    image: "https://images.unsplash.com/photo-1559582930-bb01987cf4dd?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
  }
];

const Home = () => {
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content container">
          <h1 className="hero-title">Elegance is not just being noticed, it's about being remembered.</h1>
          <p className="hero-subtitle">Discover our collection of premium bespoke suits tailored for the modern gentleman.</p>
          <div className="hero-buttons">
            <Link to="/shop">
              <Button>Shop Collection</Button>
            </Link>
            <Link to="/about">
              <Button variant="outline">Our Story</Button>
            </Link>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Featured Products */}
      <section className="section-padding featured-section">
        <div className="container">
          <div className="section-header text-center">
            <h2 className="section-title">Featured Collection</h2>
            <p className="section-desc">Handpicked for the season</p>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-lg">
            <Link to="/shop">
              <Button variant="outline">View All Suits</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features/Benefits */}
      <section className="section-padding benefits-section">
        <div className="container">
          <div className="benefits-grid">
            <div className="benefit-item">
              <h3>Premium Materials</h3>
              <p>Sourced from the finest mills in Italy and England.</p>
            </div>
            <div className="benefit-item">
              <h3>Expert Tailoring</h3>
              <p>Hand-stitched by master tailors with decades of experience.</p>
            </div>
            <div className="benefit-item">
              <h3>Perfect Fit Guarantee</h3>
              <p>Free alterations until you are 100% satisfied with the fit.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
