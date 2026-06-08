import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Check } from "lucide-react";
import "./components.css";

const ServiceCard = ({ title, description, benefits = [], ctaText, iconName }) => {
  // Dynamically resolve icon from lucide-react
  const IconComponent = Icons[iconName] || Icons.Layers;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
      className="premium-card service-card"
    >
      <div className="service-card-header">
        <div className="service-icon-wrapper">
          <IconComponent size={24} className="service-icon" />
        </div>
        <h3 className="service-card-title">{title}</h3>
      </div>

      <p className="service-card-desc">{description}</p>

      {benefits && benefits.length > 0 && (
        <ul className="service-benefits-list">
          {benefits.map((benefit, idx) => (
            <li key={idx} className="service-benefit-item">
              <div className="benefit-check-circle">
                <Check size={12} className="benefit-check" />
              </div>
              <span className="benefit-text">{benefit}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="service-card-footer">
        <Link to="/contact" className="btn btn-secondary service-card-cta">
          {ctaText || "Inquire Service"}
        </Link>
      </div>
    </motion.div>
  );
};

export default ServiceCard;
