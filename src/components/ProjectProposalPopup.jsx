import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle, X, Phone } from "lucide-react";
import "./components.css";

const ProjectProposalPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const services = [
    { value: "cctv-surveillance", label: "CCTV Surveillance" },
    { value: "door-access-control", label: "Access Control" },
    { value: "cable-networking", label: "Structured Cabling & Networking" },
    { value: "optical-fiber-cabling", label: "Optical Fiber Cabling" },
    { value: "fire-protection", label: "Fire Safety Systems" },
    { value: "conference-setup", label: "Conference Room & AV Integration" },
    { value: "public-address-system", label: "Public Address Systems" },
    { value: "epbax-intercom", label: "EPBAX & Intercom Solutions" },
    { value: "storage-solutions", label: "Data & Video Storage Solutions" },
    { value: "amc", label: "Annual Maintenance Contract (AMC)" }
  ];

  useEffect(() => {
    // Check if dismissed previously
    const isDismissed = localStorage.getItem("projectProposalDismissed");
    if (!isDismissed) {
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 20000); // 20 seconds
      return () => clearTimeout(timer);
    }
  }, []);

  const handleClose = () => {
    setIsVisible(false);
    localStorage.setItem("projectProposalDismissed", "true");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Using URLSearchParams and x-www-form-urlencoded to bypass preflight issues
    const params = new URLSearchParams();
    params.append("Name", formData.name);
    params.append("Email", formData.email);
    params.append("Phone", formData.phone);
    params.append("Company", formData.company);
    params.append("Service", formData.service);
    params.append("Message", formData.message);

    fetch("https://formsubmit.co/ajax/rajnish.tripathi12175@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        "Accept": "application/json"
      },
      body: params.toString()
    })
      .then((res) => res.json())
      .then((data) => {
        setIsSubmitting(false);
        if (data.success === "true" || data.success === true) {
          setSubmitStatus("success");
          setFormData({
            name: "",
            email: "",
            phone: "",
            company: "",
            service: "",
            message: ""
          });
          // Close after 3 seconds on success
          setTimeout(() => {
            handleClose();
          }, 3000);
        } else {
          setSubmitStatus("error");
        }
      })
      .catch(() => {
        setIsSubmitting(false);
        setSubmitStatus("error");
      });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="vengeance-overlay"
          data-lenis-prevent
        >
          <div className="vengeance-modal-container">
            {/* Background glowing effects inspired by Vengeance UI */}
            <div className="vengeance-glow-orb vengeance-glow-orb-1"></div>
            <div className="vengeance-glow-orb vengeance-glow-orb-2"></div>
            
            <motion.div
              initial={{ scale: 0.95, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.95, y: 20, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="vengeance-modal"
              data-lenis-prevent
            >
              <button
                onClick={handleClose}
                className="vengeance-close-btn"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="vengeance-modal-header">
                <h2>Let's Build Your Infrastructure</h2>
                <p>Tell us about your project requirements and we'll provide a tailored proposal.</p>
              </div>

              <div className="vengeance-modal-body">
                <AnimatePresence mode="wait">
                  {submitStatus === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      className="vengeance-success-card"
                    >
                      <CheckCircle2 size={56} className="vengeance-success-icon" />
                      <h3>Proposal Request Sent!</h3>
                      <p>Thank you! Our infrastructure specialist will contact you shortly.</p>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="vengeance-form"
                    >
                      {submitStatus === "error" && (
                        <div className="vengeance-error-alert">
                          <AlertCircle size={18} />
                          <span>Failed to submit. Please check your connection or try again later.</span>
                        </div>
                      )}
                      
                      <div className="vengeance-form-row">
                        <div className="vengeance-form-group">
                          <input
                            type="text"
                            name="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="vengeance-input"
                            placeholder="Full Name *"
                          />
                        </div>
                        <div className="vengeance-form-group">
                          <input
                            type="email"
                            name="email"
                            required
                            value={formData.email}
                            onChange={handleChange}
                            className="vengeance-input"
                            placeholder="Work Email *"
                          />
                        </div>
                      </div>

                      <div className="vengeance-form-row">
                        <div className="vengeance-form-group">
                          <input
                            type="tel"
                            name="phone"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="vengeance-input"
                            placeholder="Phone Number *"
                          />
                        </div>
                        <div className="vengeance-form-group">
                          <input
                            type="text"
                            name="company"
                            value={formData.company}
                            onChange={handleChange}
                            className="vengeance-input"
                            placeholder="Company"
                          />
                        </div>
                      </div>

                      <div className="vengeance-form-group">
                        <select
                          name="service"
                          required
                          value={formData.service}
                          onChange={handleChange}
                          className="vengeance-input vengeance-select"
                        >
                          <option value="" disabled hidden>Select Solution *</option>
                          {services.map((srv) => (
                            <option key={srv.value} value={srv.value}>
                              {srv.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="vengeance-form-group">
                        <textarea
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          className="vengeance-input vengeance-textarea"
                          rows="3"
                          placeholder="Project Details & Requirements *"
                        ></textarea>
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="vengeance-submit-btn"
                      >
                        <span className="btn-content">
                          {isSubmitting ? "Processing..." : "Request Proposal"}
                          {!isSubmitting && <Send size={16} />}
                        </span>
                        <div className="btn-glow"></div>
                      </button>

                      <div className="vengeance-contact-links">
                        <span className="contact-links-text">Or reach us directly:</span>
                        <div className="contact-links-buttons">
                          <a
                            href="tel:+917982063116"
                            className="vengeance-contact-btn phone-btn"
                            aria-label="Call Us"
                          >
                            <Phone size={18} />
                            Call Us
                          </a>
                          <a
                            href="https://wa.me/917982063116"
                            className="vengeance-contact-btn wa-btn"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat on WhatsApp"
                          >
                            <img src="/whatsapp.svg" alt="WhatsApp" width="18" height="18" />
                            WhatsApp
                          </a>
                        </div>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ProjectProposalPopup;
