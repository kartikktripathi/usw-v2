import React, { useState, useEffect, useRef } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence, animate } from "framer-motion";
import { Menu, X, Shield, ChevronRight } from "lucide-react";
import "./components.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [visible, setVisible] = useState(true);
  const location = useLocation();

  const [activeIndex, setActiveIndex] = useState(0);
  const [hoverX, setHoverX] = useState(null);
  
  const navRef = useRef(null);
  const spotlightX = useRef(0);
  const ambienceX = useRef(0);
  const lastScrollY = useRef(0);

  // Add scroll listener to slide up navbar on scroll down
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // If mobile drawer is open, keep navbar visible
      if (isOpen) {
        lastScrollY.current = currentScrollY;
        return;
      }

      if (currentScrollY <= 50) {
        setVisible(true);
      } else {
        if (currentScrollY > lastScrollY.current) {
          setVisible(false);
        } else {
          setVisible(true);
        }
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isOpen]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/about" },
    { label: "Services & Products", path: "/services-products" },
    { label: "Projects", path: "/projects" },
    { label: "Support", path: "/support" },
    { label: "Contact", path: "/contact" }
  ];

  // Track active index based on route location path
  useEffect(() => {
    const currentPath = location.pathname;
    const index = navLinks.findIndex(link => link.path === currentPath);
    if (index !== -1) {
      setActiveIndex(index);
    }
  }, [location.pathname]);

  // Handle Spotlight coordinates updates (Hover Glow)
  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;

    const handleMouseMove = (e) => {
      const rect = nav.getBoundingClientRect();
      const x = e.clientX - rect.left;
      setHoverX(x);
      spotlightX.current = x;
      nav.style.setProperty("--spotlight-x", `${x}px`);
      nav.style.setProperty("--hover-opacity", "1");
    };

    const handleMouseLeave = () => {
      setHoverX(null);
      nav.style.setProperty("--hover-opacity", "0");
      
      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
      if (activeItem) {
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const targetX = itemRect.left - navRect.left + itemRect.width / 2;
        
        animate(spotlightX.current, targetX, {
          type: "spring",
          stiffness: 220,
          damping: 24,
          onUpdate: (v) => {
            spotlightX.current = v;
            nav.style.setProperty("--spotlight-x", `${v}px`);
          }
        });
      }
    };

    nav.addEventListener("mousemove", handleMouseMove);
    nav.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      nav.removeEventListener("mousemove", handleMouseMove);
      nav.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [activeIndex]);

  // Handle Ambience indicator coordinates (Active bottom bar)
  useEffect(() => {
    if (!navRef.current) return;
    const nav = navRef.current;
    
    const timer = setTimeout(() => {
      const activeItem = nav.querySelector(`[data-index="${activeIndex}"]`);
      if (activeItem) {
        const navRect = nav.getBoundingClientRect();
        const itemRect = activeItem.getBoundingClientRect();
        const targetX = itemRect.left - navRect.left + itemRect.width / 2;

        animate(ambienceX.current, targetX, {
          type: "spring",
          stiffness: 220,
          damping: 24,
          onUpdate: (v) => {
            ambienceX.current = v;
            nav.style.setProperty("--ambience-x", `${v}px`);
          },
        });
      }
    }, 50);

    return () => clearTimeout(timer);
  }, [activeIndex]);

  const handleRequestDemo = () => {
    console.log("Integrate later");
  };

  return (
    <>
      <header className={`navbar ${!visible ? "navbar-hidden" : ""}`}>
        <div className="container nav-container">
          {/* Logo Section */}
          <Link to="/" className="logo-img">
            <img src="../../logo.png" alt="logo" className="logo-img" />
          </Link>

          {/* Desktop Navigation with Spotlight */}
          <nav ref={navRef} className="nav-desktop-links">
            {navLinks.map((link, idx) => (
              <NavLink
                key={link.path}
                to={link.path}
                data-index={idx}
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Request Demo Action */}
          <div className="nav-actions">
            <Link to="/contact" className="btn btn-primary nav-cta">
              Get Free Site Survey
            </Link>

            {/* Mobile Burger Trigger */}
            <button
              className="mobile-menu-trigger"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="mobile-drawer-overlay"
              onClick={() => setIsOpen(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: -20, x: "-50%" }}
              animate={{ opacity: 1, y: 0, x: "-50%" }}
              exit={{ opacity: 0, y: -20, x: "-50%" }}
              transition={{ duration: 0.3 }}
              className="mobile-drawer"
            >
              <div className="container mobile-drawer-container">
                <nav className="mobile-nav-links">
                  {navLinks.map((link, idx) => (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                    >
                      <NavLink
                        to={link.path}
                        onClick={() => setIsOpen(false)}
                        className={({ isActive }) =>
                          isActive ? "mobile-nav-link active" : "mobile-nav-link"
                        }
                      >
                        {link.label}
                        <ChevronRight size={16} className="mobile-chevron" />
                      </NavLink>
                    </motion.div>
                  ))}
                </nav>
                <div className="mobile-drawer-actions">
                  <Link
                    to="/contact"
                    className="btn btn-primary w-full text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    Get Free Site Survey
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
