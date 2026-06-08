import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Briefcase, Network, Award } from "lucide-react";
import "./components.css";

const ProjectCard = ({ name, industry, category, challenge, solution, outcome, imageLabel }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="project-case-study"
    >
      <div className="project-grid">
        {/* Left Side: Visual Representation */}
        <div className="project-visual-side">
          <div className="image-placeholder project-case-image">
            <div className="project-case-overlay"></div>
            <Network className="placeholder-icon-outline" size={48} />
            <span className="image-placeholder-label">{imageLabel || "Project Image Placeholder"}</span>
            <span className="image-placeholder-subtext">System Integration Field Deployment</span>
          </div>

          <div className="project-meta-badges">
            <span className="badge badge-accent">{category}</span>
            <span className="project-industry-badge">
              <Briefcase size={14} />
              {industry}
            </span>
          </div>
        </div>

        {/* Right Side: Case Study Contents */}
        <div className="project-details-side">
          <h3 className="project-case-title">{name}</h3>
          
          <div className="case-study-details">
            <div className="case-detail-block">
              <div className="case-detail-header">
                <span className="case-label">Challenge</span>
              </div>
              <p className="case-text">{challenge}</p>
            </div>

            <div className="case-detail-block">
              <div className="case-detail-header">
                <span className="case-label">Solution</span>
              </div>
              <p className="case-text">{solution}</p>
            </div>

            <div className="case-detail-block success-block">
              <div className="case-detail-header">
                <Award size={16} className="outcome-icon" />
                <span className="case-label outcome-label">Outcome</span>
              </div>
              <p className="case-text outcome-text">{outcome}</p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
