import React from "react";
import { motion } from "framer-motion";
import { Award, Briefcase, Zap, Shield } from "lucide-react";
import "./components.css";

const StatsSection = () => {
  const stats = [
    {
      value: "12+",
      label: "Years Experience",
      sub: "Founded in 2014",
      icon: Award
    },
    {
      value: "200+",
      label: "Projects Delivered",
      sub: "National Scale Deployments",
      icon: Briefcase
    },
    {
      value: "25+",
      label: "Years Industry Expertise",
      sub: "Senior Network Engineers",
      icon: Shield
    },
    {
      value: "24/7",
      label: "Support Available",
      sub: "Dedicated AMC SLA Response",
      icon: Zap
    }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <div className="stats-grid">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="stat-card"
              >
                <div className="stat-icon-wrapper">
                  <IconComponent size={24} className="stat-icon" />
                </div>
                <div className="stat-number">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className="stat-sub">{stat.sub}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
