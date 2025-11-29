import React, { useState } from 'react';
import Button from '../components/Button';
import './Contact.css';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Message sent! We will get back to you shortly.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="contact-page section-padding">
      <div className="container">
        <div className="contact-header text-center">
          <h1 className="section-title">Contact Us</h1>
          <p className="section-desc">We'd love to hear from you</p>
        </div>

        <div className="contact-content">
          <div className="contact-info-panel">
            <h2>Get in Touch</h2>
            <p>
              Whether you have a question about our suits, need help with sizing, or want to book a private appointment, our team is here to assist you.
            </p>
            
            <div className="info-item">
              <h3>Visit Us</h3>
              <p>123 Fashion Ave<br />New York, NY 10001</p>
            </div>
            
            <div className="info-item">
              <h3>Call Us</h3>
              <p>+1 (555) 123-4567</p>
            </div>
            
            <div className="info-item">
              <h3>Email Us</h3>
              <p>support@luxesuits.com</p>
            </div>
            
            <div className="info-item">
              <h3>Hours</h3>
              <p>Mon-Fri: 10am - 8pm<br />Sat-Sun: 11am - 6pm</p>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                name="email" 
                value={formData.email} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Subject</label>
              <input 
                type="text" 
                name="subject" 
                value={formData.subject} 
                onChange={handleChange} 
                required 
              />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea 
                name="message" 
                rows="5" 
                value={formData.message} 
                onChange={handleChange} 
                required 
              ></textarea>
            </div>
            <Button type="submit" className="full-width-btn">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
