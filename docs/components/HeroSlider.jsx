import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const projectImages = [
  "/projects/project1.jpg",
  "/projects/project2.jpg",
  "/projects/project3.jpg",
  "/projects/project4.jpg",
  "/projects/project5.jpg"
];

const HeroSlider = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % projectImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="hero-image-slider">
      {/* Slider Images */}
      <div className="slider-wrapper">
        <AnimatePresence initial={false}>
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.0, ease: "easeInOut" }}
            className="slider-slide"
          >
            <img
              src={projectImages[currentIndex]}
              alt={`Project ${currentIndex + 1}`}
              className="slider-img"
            />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

export default HeroSlider;
