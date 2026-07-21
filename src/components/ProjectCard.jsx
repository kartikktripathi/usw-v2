import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, Briefcase, Network, Award } from "lucide-react";
import "./components.css";

const ProjectCard = ({ id, name, industry, category, challenge, solution, outcome, imageLabel, clientProfile }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="project-case-study"
    >
      <div className="project-grid">
        {/* Left Side: Visual Representation & Client Profile */}
        <div className="project-visual-side" style={{ background: "rgba(9, 14, 26, 0.4)", display: "flex", flexDirection: "column" }}>
          {/* Image Placeholder with relative layout to overlay badges */}
          <div className="image-placeholder project-case-image" style={{ height: "200px", aspectRatio: "16/9", position: "relative", width: "100%", borderRadius: "0" }}>
            <div className="project-case-overlay"></div>
            <Network className="placeholder-icon-outline" size={44} style={{ opacity: 0.2 }} />
            <span className="image-placeholder-label" style={{ fontSize: "0.85rem", padding: "0 16px", textAlign: "center" }}>{imageLabel || "Project Deployment"}</span>
            
            {/* Badges placed absolute overlay on top of image */}
            <div className="project-meta-badges" style={{ position: "absolute", bottom: "12px", left: "12px", right: "12px", display: "flex", flexWrap: "wrap", gap: "8px", zIndex: 10 }}>
              <span className="badge badge-accent" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>{category}</span>
              <span className="project-industry-badge" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>
                <Briefcase size={10} style={{ marginRight: "4px" }} />
                {industry}
              </span>
            </div>
          </div>

          {/* Client Profile details rendered cleanly below image */}
          {clientProfile && clientProfile.length > 0 && (
            <div className="project-client-profile" style={{ 
              padding: "20px 16px", 
              flex: 1,
              display: "flex",
              flexDirection: "column",
              borderTop: "1px solid rgba(255, 255, 255, 0.05)"
            }}>
              <h4 style={{ 
                fontSize: "0.75rem", 
                color: "var(--accent-cyan)", 
                marginBottom: "12px", 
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
        <div className="project-details-side" style={{ padding: "32px" }}>
          <h3 className="project-case-title" style={{ fontSize: "1.5rem", marginBottom: "20px" }}>{name}</h3>
          
          <div className="case-study-details" style={{ gap: "16px" }}>
            <div className="case-detail-block">
              <div className="case-detail-header">
                <span className="case-label">Challenge</span>
              </div>
              <p className="case-text" style={{ fontSize: "0.92rem", lineBreak: "auto" }}>{challenge}</p>
            </div>

            <div className="case-detail-block">
              <div className="case-detail-header">
                <span className="case-label">Solution</span>
              </div>
              <p className="case-text" style={{ fontSize: "0.92rem" }}>{solution}</p>
            </div>

            <div className="case-detail-block success-block">
              <div className="case-detail-header">
                <Award size={16} className="outcome-icon" />
                <span className="case-label outcome-label">Outcome</span>
              </div>
              <p className="case-text outcome-text" style={{ fontSize: "0.92rem" }}>{outcome}</p>
            </div>
          </div>

          <div style={{ marginTop: "24px", paddingTop: "16px", borderTop: "1px solid var(--border-light)" }}>
            <Link 
              to={`/projects/${id}`} 
              className="btn btn-primary btn-sm" 
              style={{ display: "inline-flex", alignItems: "center", gap: "8px", padding: "8px 16px", fontSize: "0.85rem" }}
            >
              Read Full Case Study
              <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
