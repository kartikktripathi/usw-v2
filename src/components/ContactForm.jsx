import React, { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertCircle } from "lucide-react";
import "./components.css";

const ContactForm = () => {
  const [searchParams] = useSearchParams();
  // Check if search params has a prefilled inquiry for product category
  const initialService = searchParams.get("inquiry") || "";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    service: initialService,
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' or 'error'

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    fetch("https://formsubmit.co/ajax/rajnish.tripathi12175@gmail.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        Name: formData.name,
        Email: formData.email,
        Phone: formData.phone,
        Company: formData.company,
        Service: formData.service,
        Message: formData.message
      })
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
    <div className="contact-form-wrapper">
      <AnimatePresence mode="wait">
        {submitStatus === "success" ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="form-success-card"
          >
            <CheckCircle2 className="success-icon-badge" size={48} />
            <h3>Inquiry Submitted!</h3>
            <p>
              Thank you for reaching out. A UNISOFTWORLD infrastructure specialist will contact you within the next 2-4 business hours to discuss your project.
            </p>
            <button
              onClick={() => setSubmitStatus(null)}
              className="btn btn-primary btn-sm"
            >
              Send Another Message
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="contact-form"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="professional-form"
          >
            {submitStatus === "error" && (
              <div className="form-error-alert" style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                backgroundColor: "rgba(239, 68, 68, 0.1)",
                color: "#ef4444",
                padding: "12px 16px",
                borderRadius: "var(--radius-md)",
                border: "1px solid rgba(239, 68, 68, 0.2)",
                fontSize: "0.9rem"
              }}>
                <AlertCircle size={18} />
                <span>Failed to send email. Please verify your details or try again later.</span>
              </div>
            )}
            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="name">Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. Rahul Sharma"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="email">Work Email *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. name@company.com"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label" htmlFor="phone">Phone Number *</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. +91 99999 99999"
                />
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="company">Company / Organization *</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  required
                  value={formData.company}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="e.g. ABC Pvt Ltd"
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="service">Service Interested In *</label>
              <select
                id="service"
                name="service"
                required
                value={formData.service}
                onChange={handleChange}
                className="form-input select-input"
              >
                <option value="">-- Select a Solution --</option>
                {services.map((srv) => (
                  <option key={srv.value} value={srv.value}>
                    {srv.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="message">Project Requirements / Details *</label>
              <textarea
                id="message"
                name="message"
                required
                value={formData.message}
                onChange={handleChange}
                className="form-input textarea-input"
                rows="4"
                placeholder="Describe your site details, number of cameras/ports needed, timeline, and other specific requirements..."
              ></textarea>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary submit-btn w-full"
            >
              {isSubmitting ? (
                <>
                  <div className="form-spinner"></div>
                  Processing Request...
                </>
              ) : (
                <>
                  Request Consultation
                  <Send size={16} />
                </>
              )}
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ContactForm;
