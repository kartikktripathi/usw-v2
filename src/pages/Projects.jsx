import React from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { projectsData } from "../data/projectsData";
import "./pages.css";

const Projects = () => {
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
            <div className="projects-list">
              {projectsData.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Projects;
