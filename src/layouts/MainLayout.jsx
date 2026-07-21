import React, { useEffect, useRef } from "react";
import { Outlet, useLocation, useOutlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Phone } from "lucide-react";
import Lenis from "lenis";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import ProjectProposalPopup from "../components/ProjectProposalPopup";
import Chatbot from "../components/Chatbot";

const FrozenOutlet = () => {
  const outlet = useOutlet();
  const frozenOutlet = useRef(outlet);
  return frozenOutlet.current;
};

const ScrollToTopOnMount = ({ lenisRef }) => {
  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [lenisRef]);
  return null;
};

const MainLayout = () => {
  const { pathname } = useLocation();
  const lenisRef = useRef(null);

  // Initialize Lenis smooth scroll engine
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // easeOutExpo
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    // Add lenis-smooth class to HTML
    document.documentElement.classList.add("lenis", "lenis-smooth");

    return () => {
      lenis.destroy();
      lenisRef.current = null;
      document.documentElement.classList.remove("lenis", "lenis-smooth");
    };
  }, []);

  return (
    <>
      <Navbar />
      
      <main style={{ flex: 1, overflow: "hidden" }}>
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <ScrollToTopOnMount lenisRef={lenisRef} />
            <FrozenOutlet />
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Footer />

      <div className="floating-buttons-container">
        {/* Floating Phone Button */}
        <a
          href="tel:+917982063116"
          className="phone-float-btn"
          aria-label="Call Us"
        >
          <Phone size={24} color="currentColor" />
        </a>

        {/* Floating WhatsApp Button */}
        <a
          href="https://wa.me/917982063116"
          className="whatsapp-float-btn"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
        >
          <img src="/whatsapp.svg" alt="WhatsApp" width="28" height="28" />
        </a>

        {/* Ask APARAJITA Chatbot Trigger and Panel */}
        <Chatbot />
      </div>

      {/* Vengeance UI Project Proposal Popup */}
      <ProjectProposalPopup />
    </>
  );
};

export default MainLayout;
