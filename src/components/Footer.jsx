import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import "./components.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleRequestDemo = () => {
    console.log("Integrate later");
  };

  return (
    <footer className="footer dark-section">
      <div className="container footer-grid">
        {/* Brand Column */}
        <div className="footer-brand-col">
          <Link to="/" className="footer-logo">
            <img src="/logo.png" alt="logo" className="logo-img" />
          </Link>
          <p className="footer-description">
            Professional system integrations and electronic security infrastructure solutions designed to protect and optimize enterprise assets.
          </p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/company/unisoftworlddigitalmarketing/about/" className="social-icon-link" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
        </div>

        {/* Links Columns */}
        <div className="footer-links-col">
          <h3>Company</h3>
          <ul>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/projects">Our Projects</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h3>Products</h3>
          <ul>
            <li><Link to="/services-products?category=Wired CCTV Camera#products">IP Cameras</Link></li>
            <li><Link to="/services-products?category=Wireless CCTV Camera#products">Wireless Cameras</Link></li>
            <li><Link to="/services-products?category=Entry Access Control#products">Gate Automation</Link></li>
            <li><Link to="/services-products?category=Door Access Control#products">Door Access Control</Link></li>
          </ul>
        </div>

        <div className="footer-links-col">
          <h3>Services</h3>
          <ul>
            <li><Link to="/services-products">Fiber Splicing</Link></li>
            <li><Link to="/services-products">Structured Cabling</Link></li>
            <li><Link to="/services-products">PA & Audio Systems</Link></li>
            <li><Link to="/services-products">Storage Solutions</Link></li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div className="footer-contact-col">
          <h3>Contact Info</h3>
          <ul className="footer-contact-details">
            <li>
              <MapPin className="contact-icon" size={18} />
              <span>Sector 45, Gurgaon, Haryana, India</span>
            </li>
            <li>
              <Phone className="contact-icon" size={18} />
              <a href="tel:+917982063116">+91 79820 63116</a>
            </li>
            <li>
              <Mail className="contact-icon" size={18} />
              <a href="mailto:info@unisoftworld.co.in">info@unisoftworld.co.in</a>
            </li>
            <li>
              <Clock className="contact-icon" size={18} />
              <span>24/7 Support Available</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-container">
          <p className="copyright-text">
            &copy; {currentYear} UNISOFTWORLD. All Rights Reserved.
          </p>
          <div className="footer-bottom-links">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/contact" className="footer-bottom-cta">
              Get Free Site Survey <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
