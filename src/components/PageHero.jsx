import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import "./components.css";

const PageHero = ({ title, subtitle, breadcrumbs = [] }) => {
  return (
    <section className="page-hero dark-section">
      {/* Decorative Grid Pattern */}
      <div className="hero-grid-pattern"></div>
      <div className="hero-glow-orb"></div>

      <div className="container hero-content">
        <nav className="breadcrumbs">
          <Link to="/" className="breadcrumb-link">Home</Link>
          {breadcrumbs.map((crumb, idx) => (
            <React.Fragment key={idx}>
              <ChevronRight className="breadcrumb-separator" size={14} />
              {crumb.active ? (
                <span className="breadcrumb-current">{crumb.label}</span>
              ) : (
                <Link to={crumb.url} className="breadcrumb-link">{crumb.label}</Link>
              )}
            </React.Fragment>
          ))}
        </nav>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="hero-title"
        >
          {title}
        </motion.h1>

        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="hero-subtitle"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default PageHero;
