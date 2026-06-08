import React, { useState, useMemo } from "react";
import { SlidersHorizontal, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import { projectsData } from "../data/projectsData";
import "./pages.css";

const Projects = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Industrial Security", "Residential Security", "Commercial Security", "Educational Security"];

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projectsData;
    return projectsData.filter((project) => project.category === selectedCategory);
  }, [selectedCategory]);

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

          {/* Filter controls */}
          <div className="projects-filter-bar">
            <div className="filter-tags-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`filter-tag-btn ${
                    selectedCategory === cat ? "tag-active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* List display */}
          <div className="projects-list-wrapper">
            <AnimatePresence mode="popLayout">
              {filteredProjects.length > 0 ? (
                <motion.div layout className="projects-list">
                  {filteredProjects.map((project) => (
                    <motion.div
                      layout
                      key={project.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <ProjectCard {...project} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="empty-search-results"
                >
                  <Info className="empty-icon" size={48} />
                  <h3>No Projects in Category</h3>
                  <p>
                    We currently do not have any case studies listed under this category. Please check back later or contact us to inquire about similar works.
                  </p>
                  <button
                    onClick={() => setSelectedCategory("All")}
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: "16px" }}
                  >
                    Reset Filter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Projects;
