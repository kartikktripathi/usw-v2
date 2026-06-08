import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { ShieldCheck, ArrowRight } from "lucide-react";
import "./components.css";

const ProductCard = ({ id, title, category, description, features = [], imageLabel, iconName }) => {
  // Dynamically resolve icon from lucide-react
  const IconComponent = Icons[iconName] || Icons.Cpu;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="premium-card product-card"
    >
      {/* Category Tag */}
      <div className="product-category-wrapper">
        <span className="badge badge-primary">{category}</span>
      </div>

      {/* Image Placeholder */}
      <div className="image-placeholder product-card-image">
        <div className="image-placeholder-glow"></div>
        <ShieldCheck className="placeholder-icon-outline" size={40} />
        <span className="image-placeholder-label">{imageLabel || "Product Image Placeholder"}</span>
        <span className="image-placeholder-subtext">Enterprise Security Hardware</span>
      </div>

      {/* Info Section */}
      <div className="product-info">
        <div className="product-header">
          <div className="product-icon-wrapper">
            <IconComponent size={20} className="product-icon" />
          </div>
          <h3 className="product-title">{title}</h3>
        </div>

        <p className="product-desc">{description}</p>

        {/* Features Checklist */}
        {features && features.length > 0 && (
          <ul className="product-features-list">
            {features.map((feature, index) => (
              <li key={index} className="product-feature-item">
                <span className="bullet-dot"></span>
                <span className="product-feature-text">{feature}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Learn More / Inquire */}
      <div className="product-card-action">
        <Link to={`/contact?inquiry=${id}`} className="btn btn-secondary product-cta-btn">
          Inquire Now
          <ArrowRight size={16} />
        </Link>
      </div>
    </motion.div>
  );
};

export default ProductCard;
