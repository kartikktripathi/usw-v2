import React from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { useData } from "../lib/DataContext";
import "./pages.css";

const LoadingSpinner = () => (
  <div style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "200px", width: "100%" }}>
    <div style={{
      width: "40px",
      height: "40px",
      border: "3px solid rgba(6, 182, 212, 0.1)",
      borderTopColor: "var(--accent-cyan)",
      borderRadius: "50%",
      animation: "spin-projects 1s linear infinite"
    }} />
    <style>{`
      @keyframes spin-projects {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

const Projects = () => {
  const { projects, loading } = useData();

  return (
    <div className="projects-page">
      {/* Page Hero */}
      <PageHero
        title="Our Projects"
        subtitle="Explore detailed case studies showing our integration expertise across NCR's industries and townships."
        breadcrumbs={[{ label: "Projects", active: true }]}
      />

      {/* Case Studies grid */}
      <section className="section-padding projects-catalog-section">
        <div className="container">
          <SectionTitle
            badge="CASE STUDIES"
            title="Engineered Solutions in the Field"
            subtitle="Read about challenges faced by our corporate, industrial, and community clients, and how our integration blueprints resolved them."
          />

          {/* List display */}
          <div className="projects-list-wrapper">
            {loading ? (
              <LoadingSpinner />
            ) : (
              <div className="projects-list">
                {projects.map((project) => (
                  <ProjectCard key={project.id} {...project} />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Projects;
