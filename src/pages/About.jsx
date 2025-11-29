import React from 'react';
import './About.css';

const About = () => {
  return (
    <div className="about-page">
      <div className="about-hero section-padding text-center">
        <div className="container">
          <h1 className="section-title">Our Story</h1>
          <p className="section-desc">The pursuit of perfection</p>
        </div>
      </div>

      <div className="container section-padding">
        <div className="about-content">
          <div className="about-text">
            <h2>Heritage & Craftsmanship</h2>
            <p>
              Founded in 2010, LuxeSuits began with a simple mission: to bring the finest bespoke tailoring to the modern gentleman. We believe that a suit is more than just clothing; it is a statement of intent, a mark of respect, and a tool for success.
            </p>
            <p>
              Our suits are crafted using traditional methods handed down through generations of master tailors. We source our fabrics from the most prestigious mills in Italy and England, ensuring that every garment we produce is of the highest quality.
            </p>
            <p>
              We are committed to sustainability and ethical production. Every suit is made to order, reducing waste and ensuring that each piece is as unique as the man who wears it.
            </p>
          </div>
          <div className="about-image">
            <img src="https://images.unsplash.com/photo-1504198458649-3128b932f49e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Tailor working" />
          </div>
        </div>
      </div>

      <div className="values-section section-padding">
        <div className="container text-center">
          <h2 className="section-title">Our Values</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Quality</h3>
              <p>We never compromise on materials or construction.</p>
            </div>
            <div className="value-item">
              <h3>Service</h3>
              <p>We provide a personalized experience for every client.</p>
            </div>
            <div className="value-item">
              <h3>Integrity</h3>
              <p>We are transparent about our pricing and production.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
