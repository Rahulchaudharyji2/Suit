import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-col">
          <Link to="/" className="footer-logo">
            Luxe<span className="text-accent">Suits</span>
          </Link>
          <p className="footer-desc">
            Defining elegance for the modern gentleman. Premium bespoke suits tailored to perfection.
          </p>
          <div className="social-links">
            <a href="#" className="social-link"><Facebook size={20} /></a>
            <a href="#" className="social-link"><Instagram size={20} /></a>
            <a href="#" className="social-link"><Twitter size={20} /></a>
          </div>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Shop</h4>
          <ul className="footer-links">
            <li><Link to="/shop">All Suits</Link></li>
            <li><Link to="/shop?category=tuxedos">Tuxedos</Link></li>
            <li><Link to="/shop?category=blazers">Blazers</Link></li>
            <li><Link to="/shop?category=accessories">Accessories</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Company</h4>
          <ul className="footer-links">
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/contact">Contact</Link></li>
            <li><Link to="/faq">FAQ</Link></li>
            <li><Link to="/terms">Terms & Conditions</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact</h4>
          <ul className="contact-info">
            <li><MapPin size={16} /> <span>123 Fashion Ave, New York, NY</span></li>
            <li><Phone size={16} /> <span>+1 (555) 123-4567</span></li>
            <li><Mail size={16} /> <span>support@luxesuits.com</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} LuxeSuits. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
