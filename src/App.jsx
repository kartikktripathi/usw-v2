import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import ServicesProducts from "./pages/ServicesProducts";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Support from "./pages/Support";
import Contact from "./pages/Contact";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import { DataProvider } from "./lib/DataContext";
import "./App.css";

function App() {
  return (
    <DataProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services-products" element={<ServicesProducts />} />
            <Route path="products" element={<Navigate to="/services-products" replace />} />
            <Route path="services" element={<Navigate to="/services-products" replace />} />
            <Route path="projects" element={<Projects />} />
            <Route path="projects/:id" element={<ProjectDetail />} />
            <Route path="support" element={<Support />} />
            <Route path="contact" element={<Contact />} />
            <Route path="privacy-policy" element={<PrivacyPolicy />} />
            {/* Fallback route redirection */}
            <Route path="*" element={<Home />} />
          </Route>
        </Routes>
      </Router>
    </DataProvider>
  );
}

export default App;
