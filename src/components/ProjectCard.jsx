import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Briefcase, Network, Award } from "lucide-react";
import "./components.css";

const ProjectCard = ({ id, name, industry, category, challenge, solution, outcome, imageLabel, clientProfile, project_img }) => {
  // Sequentially check multiple extensions to support any format without manual conversions
  const extensions = ["png", "jpg", "webp", "jpeg"];
  const [extIndex, setExtIndex] = useState(0);

  const imgPath = project_img || (extIndex < extensions.length 
    ? `/projects/${id}.${extensions[extIndex]}`
    : null);

  const handleImgError = () => {
    setExtIndex(prev => prev + 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6 }}
      className="project-case-study"
    >
      <div className="project-grid" style={{ display: "grid", gridTemplateColumns: "1.2fr 2fr", minHeight: "350px" }}>
        
        {/* Left Side: Visual Representation or Image Overlay (objectFit: contain with dark bg to prevent cropping) */}
        <div className="project-visual-side" style={{ position: "relative", width: "100%", height: "100%", minHeight: "350px", overflow: "hidden", background: "#090e1a" }}>
          {imgPath ? (
            <div style={{ width: "100%", height: "100%", position: "absolute", top: 0, left: 0 }}>
              <img 
                src={imgPath} 
                alt={name} 
                onError={handleImgError} 
                style={{ width: "100%", height: "100%", objectFit: "contain", display: "block", padding: "8px" }}
              />
              <div className="project-case-overlay" style={{ zIndex: 1 }}></div>
              
              {/* Badges placed absolute overlay on top of image */}
              <div className="project-meta-badges" style={{ position: "absolute", bottom: "16px", left: "16px", right: "16px", display: "flex", flexWrap: "wrap", gap: "8px", zIndex: 10 }}>
                <span className="badge badge-accent" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>{category}</span>
                <span className="project-industry-badge" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>
                  <Briefcase size={10} style={{ marginRight: "4px" }} />
                  {industry}
                </span>
              </div>
            </div>
          ) : (
            /* Image Placeholder stretching to fill the height */
            <div className="image-placeholder project-case-image" style={{ 
              height: "100%", 
              width: "100%", 
              position: "absolute", 
              top: 0, 
              left: 0, 
              display: "flex", 
              flexDirection: "column", 
              justifyContent: "center", 
              alignItems: "center", 
              borderRadius: "0",
              border: "none",
              background: "var(--primary-deep)"
            }}>
              <div className="project-case-overlay"></div>
              <Network className="placeholder-icon-outline" size={44} style={{ opacity: 0.25, zIndex: 2, marginBottom: "8px" }} />
              <span className="image-placeholder-label" style={{ 
                fontSize: "0.88rem", 
                padding: "0 16px", 
                textAlign: "center",
                fontWeight: "600",
                color: "#ffffff",
                zIndex: 2 
              }}>{imageLabel || "Project Deployment"}</span>
              <span style={{ fontSize: "0.7rem", color: "rgba(255, 255, 255, 0.4)", zIndex: 2, marginTop: "2px" }}>System Integration Deployment</span>
              
              {/* Badges placed absolute overlay on top of image */}
              <div className="project-meta-badges" style={{ position: "absolute", bottom: "16px", left: "16px", right: "16px", display: "flex", flexWrap: "wrap", gap: "8px", zIndex: 10 }}>
                <span className="badge badge-accent" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>{category}</span>
                <span className="project-industry-badge" style={{ fontSize: "0.68rem", padding: "3px 8px" }}>
                  <Briefcase size={10} style={{ marginRight: "4px" }} />
                  {industry}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Case Study Contents & Client Profile */}
        <div className="project-details-side" style={{ padding: "32px", display: "flex", flexDirection: "column", justifycontent: "space-between" }}>
          <div>
            {/* Clickable title linking to full case study */}
            <h3 className="project-case-title" style={{ fontSize: "1.45rem", marginBottom: "16px" }}>
              <Link 
                to={`/projects/${id}`} 
                style={{ color: "inherit", textDecoration: "none", transition: "color var(--transition-fast)" }}
                className="project-title-hover"
              >
                {name}
              </Link>
            </h3>
            
            {/* Client Profile details rendered cleanly on the right side */}
            {clientProfile && clientProfile.length > 0 && (
              <div className="project-client-profile-right" style={{ 
                marginBottom: "20px", 
                padding: "12px 14px", 
                background: "var(--bg-light)", 
                borderRadius: "8px", 
                border: "1px solid var(--border-light)"
              }}>
                <h4 style={{ 
                  fontSize: "0.75rem", 
                  color: "var(--accent-blue)", 
                  marginBottom: "8px", 
                  textTransform: "uppercase", 
                  letterSpacing: "1px",
                  fontWeight: "700"
                }}>Client Profile</h4>
                <div style={{ display: "flex", flexWrap: "wrap", columnGap: "16px", rowGap: "6px" }}>
                  {clientProfile.map((spec, i) => (
                    <div key={i} style={{ 
                      fontSize: "0.82rem", 
                      color: "var(--text-main)", 
                      display: "flex", 
                      alignItems: "center", 
                      gap: "6px"
                    }}>
                      <span style={{ 
                        width: "5px", 
                        height: "5px", 
                        borderRadius: "50%", 
                        background: "var(--accent-blue)", 
                        flexShrink: 0
                      }}></span>
                      {spec}
                    </div>
                  ))}
                </div>
              </div>
            )}
            
            <div className="case-study-details" style={{ gap: "16px" }}>
              <div className="case-detail-block">
                <div className="case-detail-header">
                  <span className="case-label">Challenge</span>
                </div>
                <p className="case-text" style={{ fontSize: "0.92rem" }}>{challenge}</p>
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
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCard;
