import React, { useState, useMemo, useEffect } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import { Search, Info } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import ProductCard from "../components/ProductCard";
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
      animation: "spin-services 1s linear infinite"
    }} />
    <style>{`
      @keyframes spin-services {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

const ServicesProducts = () => {
  const { products, services, loading } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();

  // Get category from query parameter if present
  const categoryParam = searchParams.get("category");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "All");

  // Update selected category when query parameter changes
  useEffect(() => {
    setSelectedCategory(categoryParam || "All");
  }, [categoryParam]);

  // Handle smooth scroll if page loads with #products hash
  useEffect(() => {
    if (location.hash === "#products") {
      const el = document.getElementById("products-catalog-section");
      if (el) {
        const timer = setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
        }, 150);
        return () => clearTimeout(timer);
      }
    }
  }, [location.pathname, location.hash]);

  // Get unique categories for filters
  const categories = useMemo(() => {
    const allCats = products.map((prod) => prod.category);
    return ["All", ...new Set(allCats)];
  }, [products]);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [products, searchQuery, selectedCategory]);

  return (
    <div className="services-products-page">
      {/* Page Hero */}
      <PageHero
        title="Services & Products"
        subtitle="Structured fiber backbones, boardroom setups, PA speakers, hybrid storage arrays, and network consulting. Industrial-grade CCTV surveillance, access panels, biometrics, turnstiles, and fire safety systems."
        breadcrumbs={[{ label: "Services & Products", active: true }]}
      />

      {/* Services Catalogue */}
      <section className="section-padding services-list-section">
        <div className="container">
          <SectionTitle
            badge="OUR CAPABILITIES"
            title="Professional IT & Integrations Engineering"
            subtitle="We design clean, robust communication links and smart systems. Sourced, verified, and certified to meet high corporate and industrial demands."
          />

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="card-grid">
              {services.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Products Catalogue */}
      <section id="products-catalog-section" className="section-padding products-catalog-section bg-white-contrast">
        <div className="container">
          <SectionTitle
            badge="HARDWARE CATALOG"
            title="Integrated Physical Security Systems"
            subtitle="Explore our active security products. Use filters to sort by category or look up specific hardware specs."
          />

          {/* Controls Bar (Search & Filter) */}
          <div className="products-controls-bar">
            {/* Filter Tags */}
            <div className="filter-tags-list">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    if (cat === "All") {
                      searchParams.delete("category");
                    } else {
                      searchParams.set("category", cat);
                    }
                    setSearchParams(searchParams, { replace: true, preventScrollReset: true });
                  }}
                  className={`filter-tag-btn ${
                    selectedCategory === cat ? "tag-active" : ""
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Keyword Search Input */}
            <div className="search-input-wrapper">
              <Search className="search-icon" size={18} />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-input products-search-bar"
              />
            </div>
          </div>

          {/* Grid layout */}
          {loading ? (
            <LoadingSpinner />
          ) : (
            <AnimatePresence mode="popLayout">
              {filteredProducts.length > 0 ? (
                <motion.div 
                  layout
                  className="card-grid"
                >
                  {filteredProducts.map((product) => (
                    <motion.div
                      layout
                      key={product.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ProductCard {...product} />
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="empty-search-results"
                >
                  <Info className="empty-icon" size={48} />
                  <h3>No Products Found</h3>
                  <p>
                    We couldn't find any security hardware matching your current search parameters. Try adjusting your category filter or keyword input.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("All");
                      searchParams.delete("category");
                      setSearchParams(searchParams, { replace: true, preventScrollReset: true });
                    }}
                    className="btn btn-secondary btn-sm"
                    style={{ marginTop: "16px" }}
                  >
                    Reset All Filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default ServicesProducts;
