import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { 
  ShieldCheck, 
  CheckCircle2, 
  Scale, 
  AlertTriangle, 
  Info, 
  MapPin, 
  Phone, 
  Mail, 
  FileText, 
  Eye, 
  ShieldAlert, 
  Layers, 
  Clock, 
  UserCheck 
} from "lucide-react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import "./pages.css";

const PrivacyPolicy = () => {
  const complianceCards = [
    {
      title: "Right To Privacy",
      desc: "In 2017, the Supreme Court of India recognized privacy as a fundamental right under Article 21 of the Constitution of India. This recognition influences how surveillance systems, including CCTV monitoring, should be implemented and managed.",
      icon: Scale
    },
    {
      title: "Data Protection Regulations",
      desc: "India's evolving data protection framework seeks to regulate the collection, processing, and storage of personal information. Organizations using surveillance systems should ensure transparency, accountability, and lawful handling of recorded information.",
      icon: ShieldCheck
    },
    {
      title: "Purpose Limitation",
      desc: "CCTV systems should be deployed only for legitimate purposes such as security, safety, access management, asset protection, and incident investigation.",
      icon: FileText
    },
    {
      title: "Data Minimization",
      desc: "Only information necessary for achieving the intended security objective should be collected and retained.",
      icon: Layers
    },
    {
      title: "Footage Retention",
      desc: "Recorded footage should be stored only for reasonable periods based on operational, contractual, or legal requirements.",
      icon: Clock
    },
    {
      title: "Compliance Requirements",
      desc: "Organizations deploying surveillance systems should comply with applicable laws, industry requirements, organizational policies, and local regulations.",
      icon: UserCheck
    }
  ];

  const bestPractices = [
    { title: "Purpose-driven installation", desc: "Setting up cameras strictly for predefined security coverage areas." },
    { title: "Proper signage and visitor awareness", desc: "Displaying prominent notices informing individuals of surveillance zones." },
    { title: "Controlled access to recorded footage", desc: "Ensuring video feeds and history logs are password-protected." },
    { title: "Secure storage of surveillance data", desc: "Using local RAID arrays, firewalls, and encrypted drives." },
    { title: "Periodic system maintenance", desc: "Regular cleaning and integrity testing of panels and cameras." },
    { title: "Responsible data retention practices", desc: "Auto-deletion policies for footage past the expiration window." },
    { title: "Authorized personnel access only", desc: "Restricting monitoring desk controls to qualified operators." },
    { title: "Regular compliance reviews", desc: "Auditing surveillance setups to ensure alignment with regulations." }
  ];

  return (
    <div className="privacy-policy-page">
      {/* Page Hero */}
      <PageHero
        title="Privacy Policy"
        subtitle="Privacy Policy & CCTV Data Protection Guidelines"
        breadcrumbs={[{ label: "Privacy Policy", active: true }]}
      />

      {/* Section 1 - Purpose of This Policy */}
      <section className="section-padding privacy-purpose-section">
        <div className="container">
          <div className="story-flex-container">
            <div className="story-content-block">
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 0.8, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="privacy-intro-text"
              >
                UNISOFTWORLD is committed to protecting the privacy, safety, and security of our clients, employees, visitors, and stakeholders. This policy explains how CCTV surveillance systems and related data may be used, managed, and protected.
              </motion.p>
              
              <span className="badge badge-primary">OVERVIEW</span>
              <h2 className="section-main-heading">What's The Purpose Of This Document?</h2>
              <p>
                As a professional provider of security and surveillance infrastructure solutions, UNISOFTWORLD is committed to helping organizations protect people, property, and assets.
              </p>
              <p>
                The purpose of this document is to explain how CCTV systems may be managed and utilized, and how personal information captured through surveillance systems may be processed in accordance with applicable privacy principles and legal requirements.
              </p>
              <p>
                This policy is intended to promote transparency, responsible usage, and awareness regarding surveillance technologies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2 - Privacy & Surveillance in India */}
      <section className="section-padding privacy-india-section bg-white-contrast">
        <div className="container">
          <SectionTitle
            badge="LEGAL FRAMEWORK"
            title="Privacy Rights & CCTV Surveillance In India"
            subtitle="Understand how digital security infrastructure aligns with legal and constitutional guidelines."
          />

          <div className="card-grid-3">
            {complianceCards.map((card, idx) => {
              const IconComponent = card.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className="premium-card compliance-detail-card"
                >
                  <div className="compliance-card-icon-wrapper">
                    <IconComponent size={24} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3 - Best Practices */}
      <section className="section-padding privacy-practices-section">
        <div className="container">
          <SectionTitle
            badge="BEST PRACTICES"
            title="Recommended CCTV & Security Best Practices"
            subtitle="Key operational steps to implement secure and privacy-respecting physical systems."
          />

          <div className="card-grid-4">
            {bestPractices.map((practice, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="premium-card checklist-card"
              >
                <div className="checklist-icon-check">
                  <CheckCircle2 size={18} />
                </div>
                <h3>{practice.title}</h3>
                <p>{practice.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4, 5, 6 - Grid of Regulations & Considerations */}
      <section className="section-padding privacy-regulations-section bg-white-contrast">
        <div className="container">
          <div className="card-grid-3">
            {/* Section 4 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="premium-card regulation-block-card"
            >
              <span className="badge badge-accent mb-4">LOCAL LAWS</span>
              <h3>Local Regulatory Considerations</h3>
              <p>
                Specific states, municipalities, institutions, and industries may establish additional requirements regarding CCTV deployment, signage, storage duration, access permissions, and data handling practices.
              </p>
              <p>
                Organizations should ensure compliance with any regulations applicable to their operational location and industry sector.
              </p>
            </motion.div>

            {/* Section 5 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="premium-card regulation-block-card"
            >
              <span className="badge badge-accent mb-4">ETHICAL RULES</span>
              <h3>Responsible Surveillance</h3>
              <p>
                Indian courts have emphasized that surveillance practices should balance security requirements with individual privacy rights. Excessive, intrusive, or unjustified monitoring may conflict with privacy principles.
              </p>
              <p>
                UNISOFTWORLD encourages responsible, transparent, and ethical deployment of surveillance systems.
              </p>
            </motion.div>

            {/* Section 6 */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="premium-card regulation-block-card"
            >
              <span className="badge badge-accent mb-4">VISIBILITY</span>
              <h3>Transparency & Awareness</h3>
              <p>
                Organizations should communicate surveillance practices whenever appropriate and ensure individuals are informed about the presence and purpose of CCTV systems through proper notices, signage, and policies.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 7 - Important Disclaimer */}
      <section className="section-padding privacy-disclaimer-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="disclaimer-callout-card"
          >
            <div className="disclaimer-icon-wrapper">
              <AlertTriangle size={32} />
            </div>
            <div className="disclaimer-content">
              <h3>Disclaimer</h3>
              <p>
                The information provided on this page is intended for general awareness regarding CCTV privacy considerations and security system implementation.
              </p>
              <p>
                This page should not be considered legal advice. Privacy regulations and compliance requirements may vary depending on jurisdiction, industry, and future legislative changes.
              </p>
              <p>
                Organizations are encouraged to consult qualified legal or compliance professionals regarding specific obligations.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Section 8 - Conclusion & Contact Section */}
      <section className="section-padding-large privacy-conclusion-section bg-white-contrast">
        <div className="container">
          <div className="conclusion-grid">
            {/* Conclusion text */}
            <div className="conclusion-text-col">
              <span className="badge badge-primary">CONCLUSION</span>
              <h2>Building Secure and Privacy-Conscious Systems</h2>
              <p>
                While privacy and data protection regulations continue to evolve, organizations should prioritize transparency, responsible surveillance practices, and secure handling of recorded information.
              </p>
              <p>
                UNISOFTWORLD remains committed to implementing professional security solutions that respect privacy principles while supporting safety and operational requirements.
              </p>
            </div>

            {/* Final Contact Card */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="premium-card privacy-contact-card dark-card"
            >
              <div className="contact-card-bg-glow"></div>
              <h3>Questions About Security & Privacy?</h3>
              <p className="org-sub">UNISOFTWORLD</p>

              <div className="privacy-contact-details">
                <div className="contact-detail-row">
                  <Mail size={16} />
                  <a href="mailto:info@unisoftworld.co.in">info@unisoftworld.co.in</a>
                </div>
                <div className="contact-detail-row">
                  <Phone size={16} />
                  <a href="tel:+917982063116">+91 79820 63116</a>
                </div>
                <div className="contact-detail-row">
                  <MapPin size={16} />
                  <span>Sector 45, Gurgaon, Haryana, India</span>
                </div>
              </div>

              <Link to="/contact" className="btn btn-primary contact-link-btn">
                Contact Us
              </Link>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyPolicy;
