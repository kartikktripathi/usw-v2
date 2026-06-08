import React, { useState, useMemo } from "react";
import { Search, Info, SlidersHorizontal } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import CTASection from "../components/CTASection";
import { productsData } from "../data/productsData";
import "./pages.css";

const Products = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Get unique categories for filters
  const categories = useMemo(() => {
    const allCats = productsData.map((prod) => prod.category);
    return ["All", ...new Set(allCats)];
  }, []);

  // Filter & Search Logic
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const matchesSearch =
        product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.features.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

      return matchesCategory && matchesSearch;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="products-page">
      {/* Page Hero */}
      <PageHero
        title="Security Products"
        subtitle="Industrial-grade CCTV surveillance, access panels, biometrics, turnstiles, and fire safety systems."
        breadcrumbs={[{ label: "Products", active: true }]}
      />

      {/* Main product catalogue */}
      <section className="section-padding products-catalog-section">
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
                  onClick={() => setSelectedCategory(cat)}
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
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: "16px" }}
                >
                  Reset All Filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Products;
