import React, { useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Briefcase, Award, CheckCircle2, ShieldAlert, Sparkles, Building2, MapPin, Calendar, HelpCircle } from "lucide-react";
import PageHero from "../components/PageHero";
import CTASection from "../components/CTASection";
import { useData } from "../lib/DataContext";
import "./pages.css";

const LoadingSpinner = () => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "200px", width: "100%", padding: "100px 0" }}>
    <div style={{
      width: "40px",
      height: "40px",
      border: "3px solid rgba(6, 182, 212, 0.1)",
      borderTopColor: "var(--accent-cyan)",
      borderRadius: "50%",
      animation: "spin-detail 1s linear infinite"
    }} />
    <style>{`
      @keyframes spin-detail {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

const ProjectDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { projects, loading } = useData();

  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (loading) {
    return (
      <div className="project-detail-page bg-light" style={{ minHeight: "100vh" }}>
        <PageHero
          title="Loading Case Study..."
          subtitle="Fetching latest system integration details from the cloud."
          breadcrumbs={[
            { label: "Projects", link: "/projects" },
            { label: "Loading", active: true }
          ]}
        />
        <LoadingSpinner />
        <CTASection />
      </div>
    );
  }

  // Find the project matching the URL id
  const project = projects.find((p) => p.id === id);

  // If the project doesn't exist, redirect or show message
  if (!project) {
    return (
      <div className="project-detail-page">
        <PageHero
          title="Case Study Not Found"
          subtitle="The requested case study could not be located in our records."
          breadcrumbs={[
            { label: "Projects", link: "/projects" },
            { label: "Not Found", active: true }
          ]}
        />
        <section className="section-padding text-center">
          <div className="container" style={{ padding: "80px 0" }}>
            <ShieldAlert size={64} color="var(--accent-blue)" style={{ marginBottom: "20px" }} />
            <h2>Resource Not Found</h2>
            <p style={{ color: "var(--text-muted)", margin: "16px 0 24px" }}>
              The case study identifier "{id}" does not match any project.
            </p>
            <Link to="/projects" className="btn btn-primary">
              Back to Projects
            </Link>
          </div>
        </section>
        <CTASection />
      </div>
    );
  }

  return (
    <div className="project-detail-page bg-light" style={{ minHeight: "100vh" }}>
      {/* Page Hero with Breadcrumbs */}
      <PageHero
        title={project.name}
        subtitle={`${project.category} | Case Study detailing custom integration for ${project.industry}.`}
        breadcrumbs={[
          { label: "Projects", link: "/projects" },
          { label: project.name, active: true }
        ]}
      />

      {/* Main Case Study Section */}
      <section className="section-padding" style={{ padding: "60px 0" }}>
        <div className="container">
          {/* Back button */}
          <div style={{ marginBottom: "32px" }}>
            <Link 
              to="/projects" 
              className="btn-back" 
              style={{ 
                display: "inline-flex", 
                alignItems: "center", 
                gap: "8px", 
                color: "var(--text-main)", 
                textDecoration: "none",
                fontWeight: "600",
                fontSize: "0.95rem",
                transition: "color var(--transition-fast)"
              }}
              onMouseEnter={(e) => e.target.style.color = "var(--accent-blue)"}
              onMouseLeave={(e) => e.target.style.color = "var(--text-main)"}
            >
              <ArrowLeft size={18} />
              Back to Projects Catalog
            </Link>
          </div>

          {/* Two Column Grid */}
          <div style={{ 
            display: "grid", 
            gridTemplateColumns: "minmax(300px, 1fr) 2.2fr", 
            gap: "40px",
            alignItems: "start"
          }} className="project-detail-grid">
            
            {/* LEFT SIDEBAR: Client Profile Sheet & Key Learning Box */}
            <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
              
              {/* Client Profile Card */}
              <div className="premium-card" style={{ 
                padding: "24px", 
                background: "var(--primary-deep)", 
                borderRadius: "16px",
                border: "1px solid rgba(255, 255, 255, 0.05)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
                  <div style={{ 
                    width: "36px", 
                    height: "36px", 
                    borderRadius: "8px", 
                    background: "rgba(6, 182, 212, 0.1)", 
                    display: "flex", 
                    alignItems: "center", 
                    justifyContent: "center",
                    color: "var(--accent-cyan)"
                  }}>
                    <Building2 size={18} />
                  </div>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "#ffffff", margin: 0 }}>Client Profile</h3>
                </div>

                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "12px" }}>
                  {project.clientProfile && project.clientProfile.map((spec, index) => (
                    <li key={index} style={{ 
                      fontSize: "0.9rem", 
                      color: "rgba(255, 255, 255, 0.8)", 
                      display: "flex", 
                      alignItems: "flex-start", 
                      gap: "10px",
                      lineHeight: "1.4"
                    }}>
                      <span style={{ 
                        width: "6px", 
                        height: "6px", 
                        borderRadius: "50%", 
                        background: "var(--accent-cyan)", 
                        marginTop: "7px",
                        flexShrink: 0
                      }}></span>
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Learning Callout */}
              {project.keyLearning && (
                <div className="premium-card" style={{ 
                  padding: "24px", 
                  background: "linear-gradient(135deg, rgba(37, 99, 235, 0.08) 0%, rgba(6, 182, 212, 0.04) 100%)",
                  borderRadius: "16px",
                  border: "1px solid rgba(37, 99, 235, 0.15)",
                  boxShadow: "0 4px 20px rgba(37, 99, 235, 0.05)"
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px", color: "var(--accent-blue)" }}>
                    <Sparkles size={16} />
                    <h4 style={{ fontSize: "0.85rem", fontWeight: "700", textTransform: "uppercase", letterSpacing: "1px", margin: 0 }}>
                      Key Engineering Learning
                    </h4>
                  </div>
                  <p style={{ 
                    fontSize: "0.9rem", 
                    lineHeight: "1.5", 
                    color: "var(--text-main)", 
                    fontStyle: "italic",
                    fontWeight: "500",
                    margin: 0 
                  }}>
                    "{project.keyLearning}"
                  </p>
                </div>
              )}
            </div>

            {/* RIGHT MAIN SECTION: Project Chronology & Deep Dive */}
            <div className="premium-card" style={{ 
              padding: "40px", 
              background: "#ffffff", 
              borderRadius: "16px",
              border: "1px solid var(--border-light)",
              boxShadow: "var(--shadow-sm)"
            }}>
              
              {/* 1. Background Section */}
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "12px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  1. Background & Context
                </h3>
                <p style={{ fontSize: "0.96rem", lineHeight: "1.6", color: "var(--text-main)", margin: 0 }}>
                  {project.background}
                </p>
              </div>

              {/* 2. Challenge & Methodology */}
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "12px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  2. Challenges & Our Methodology
                </h3>
                <p style={{ fontSize: "0.96rem", lineHeight: "1.6", color: "var(--text-main)", marginBottom: "16px" }}>
                  {project.challenge}
                </p>
                
                {project.approachSummary && (
                  <p style={{ fontSize: "0.96rem", fontWeight: "500", color: "var(--text-main)", marginBottom: "16px" }}>
                    {project.approachSummary}
                  </p>
                )}

                {/* Structured Approach list */}
                <div style={{ 
                  background: "var(--bg-light)", 
                  padding: "20px", 
                  borderRadius: "12px", 
                  border: "1px solid var(--border-light)" 
                }}>
                  <h4 style={{ fontSize: "0.85rem", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.8px", marginBottom: "12px", fontWeight: "700" }}>
                    Step-by-step Audit Protocol
                  </h4>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                    {project.approach && project.approach.map((step, idx) => (
                      <li key={idx} style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "0.92rem", color: "var(--text-main)" }}>
                        <span style={{ 
                          width: "20px", 
                          height: "20px", 
                          borderRadius: "50%", 
                          background: "var(--accent-blue)", 
                          color: "#ffffff", 
                          display: "flex", 
                          alignItems: "center", 
                          justifyContent: "center", 
                          fontSize: "0.75rem", 
                          fontWeight: "700",
                          flexShrink: 0
                        }}>
                          {idx + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* 3. Root Cause Investigation */}
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "12px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  3. Root Cause Investigation
                </h3>
                <div style={{ 
                  background: "rgba(239, 68, 68, 0.04)", 
                  borderLeft: "4px solid rgba(239, 68, 68, 0.6)", 
                  padding: "16px 20px", 
                  borderRadius: "0 8px 8px 0",
                  marginBottom: "16px"
                }}>
                  <p style={{ fontSize: "0.96rem", lineHeight: "1.6", color: "var(--text-main)", margin: 0 }}>
                    {project.investigation}
                  </p>
                </div>
              </div>

              {/* 4. Permanent Solution */}
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "12px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  4. Permanent Solution Implemented
                </h3>
                <p style={{ fontSize: "0.96rem", lineHeight: "1.6", color: "var(--text-main)", margin: 0 }}>
                  {project.permanentSolution}
                </p>
              </div>

              {/* 5. Results & Metrics */}
              <div style={{ marginBottom: "32px" }}>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "16px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  5. Project Results
                </h3>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }} className="results-grid">
                  {project.resultsList && project.resultsList.map((result, idx) => (
                    <div key={idx} style={{ 
                      padding: "16px", 
                      background: "rgba(34, 197, 94, 0.04)", 
                      borderRadius: "10px", 
                      border: "1px solid rgba(34, 197, 94, 0.15)",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "10px"
                    }}>
                      <CheckCircle2 size={18} color="#22c55e" style={{ flexShrink: 0, marginTop: "2px" }} />
                      <p style={{ fontSize: "0.9rem", color: "var(--text-main)", margin: 0, lineHeight: "1.4" }}>
                        {result}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Outcome */}
              <div>
                <h3 style={{ fontSize: "1.3rem", fontWeight: "700", color: "var(--text-dark)", marginBottom: "12px", borderBottom: "2px solid var(--border-light)", paddingBottom: "6px" }}>
                  6. Client Relationship Outcome
                </h3>
                <div style={{ 
                  background: "rgba(34, 197, 94, 0.05)", 
                  padding: "20px", 
                  borderRadius: "12px", 
                  border: "1px solid rgba(34, 197, 94, 0.2)",
                  display: "flex",
                  alignItems: "flex-start",
                  gap: "12px"
                }}>
                  <Award size={24} color="#22c55e" style={{ flexShrink: 0, marginTop: "2px" }} />
                  <div>
                    <h4 style={{ fontSize: "1rem", color: "#166534", fontWeight: "700", marginBottom: "6px" }}>
                      Earned Long-term Trust
                    </h4>
                    <p style={{ fontSize: "0.96rem", lineHeight: "1.6", color: "var(--text-main)", margin: 0 }}>
                      {project.outcomeDetail || project.outcome}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default ProjectDetail;
