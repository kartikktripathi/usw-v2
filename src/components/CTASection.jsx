import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import "./components.css";

const CTASection = () => {
  const handleRequestDemo = () => {
    console.log("Integrate later");
  };

  return (
    <section className="cta-section dark-section section-padding-large">
      {/* Decorative abstract elements */}
      <div className="cta-radial-glow"></div>
      
      <div className="container cta-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="cta-icon-badge"
        >
          <ShieldCheck size={36} className="cta-icon" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="cta-heading"
        >
          Ready to Secure Your Business?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="cta-subhead"
        >
          Consult with our security and networking architects today. Get a customized, comprehensive integration proposal for your facility.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="cta-buttons"
        >
          <Link to="/contact" className="btn btn-accent btn-lg">
            Get Free Site Survey
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
