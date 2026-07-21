import React from "react";
import { motion } from "framer-motion";
import { ExternalLink, Briefcase, Network, Award } from "lucide-react";
import "./components.css";

const ProjectCard = ({ name, industry, category, challenge, solution, outcome, imageLabel, clientProfile }) => {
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

          {clientProfile && clientProfile.length > 0 && (
            <div className="project-client-profile" style={{ 
              marginTop: "20px", 
              padding: "16px", 
              background: "rgba(30, 41, 59, 0.4)", 
              borderRadius: "12px", 
              border: "1px solid rgba(255, 255, 255, 0.05)" 
            }}>
              <h4 style={{ 
                fontSize: "0.78rem", 
                color: "var(--accent-cyan)", 
                marginBottom: "10px", 
                textTransform: "uppercase", 
                letterSpacing: "1.2px",
                fontWeight: "700"
              }}>Client Profile</h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "6px" }}>
                {clientProfile.map((spec, i) => (
                  <li key={i} style={{ 
                    fontSize: "0.85rem", 
                    color: "var(--text-light)", 
                    display: "flex", 
                    alignItems: "flex-start", 
                    gap: "8px",
                    lineHeight: "1.3"
                  }}>
                    <span style={{ 
                      width: "6px", 
                      height: "6px", 
                      borderRadius: "50%", 
                      background: "var(--accent-cyan)", 
                      marginTop: "5px",
                      flexShrink: 0
                    }}></span>
                    {spec}
                  </li>
                ))}
              </ul>
            </div>
          )}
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
