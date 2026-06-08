import React from "react";
import { motion } from "framer-motion";
import { Target, Eye, ShieldCheck, Zap, Heart, Award, ArrowUpRight, FileText } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import StatsSection from "../components/StatsSection";
import CTASection from "../components/CTASection";
import StaggeredGrid from "../components/ui/StaggeredGrid";
import { aboutCertificatesData } from "../data/aboutCertificates";
import { brandPartnersData } from "../data/aboutBrands";
import "./pages.css";

const About = () => {
  const timelineData = [
    {
      year: "2014",
      title: "Founded & Initial Software Focus",
      desc: "UNISOFTWORLD established its foundations in Gurgaon as a software development service provider, building enterprise custom applications and tools."
    },
    {
      year: "2020",
      title: "Electronic Security Division Launch",
      desc: "Responding to growing demand, we expanded into physical systems integration. Launched a specialized division for CCTV, access locks, and perimeter safety installations."
    },
    {
      year: "2022",
      title: "Major Infrastructure Expansion",
      desc: "Added enterprise IT infrastructure capabilities, specializing in structured Cat6 networking, campus optical fiber backbones, and server storage designs."
    },
    {
      year: "2026",
      title: "200+ Projects Milestone",
      desc: "Delivered unified security and IT networking networks for major corporations, premium residential societies, and industrial assembly plants across NCR."
    }
  ];

  const values = [
    {
      title: "Trust",
      desc: "We stand as a transparent, reliable partner, delivering security solutions that shield our clients' vital business assets.",
      icon: ShieldCheck
    },
    {
      title: "Innovation",
      desc: "We integrate state-of-the-art technologies, including AI analytics and optical splicing, to keep networks future-ready.",
      icon: Zap
    },
    {
      title: "Quality",
      desc: "We run rigorous checks and source certified equipment (UL, EN54) to guarantee zero-downtime operations.",
      icon: Award
    },
    {
      title: "Commitment",
      desc: "Our work does not end with installation. We commit to 24/7 client support, custom training, and robust SLA care.",
      icon: Heart
    }
  ];

  return (
    <div className="about-page">
      {/* Page Hero */}
      <PageHero
        title="About Us"
        subtitle="Bridging the gap between software reliability, electronic security, and complex IT infrastructure integrations."
        breadcrumbs={[{ label: "About Us", active: true }]}
      />

      {/* Company Story Section */}
      <section className="section-padding about-story-section">
        <div className="container">
          <div className="about-story-grid">
            {/* Story text */}
            <div className="about-story-content">
              <span className="badge badge-primary">OUR JOURNEY</span>
              <h2>A Legacy of Security & Connectivity Integration</h2>
              <p>
                UNISOFTWORLD started as a software development house, designing efficient software solutions for business operations. Recognizing a growing demand for reliable technical implementation on the physical front, we combined our software experience with electronic security systems and structured IT networking.
              </p>
              <p>
                Today, we operate as a full-service systems integrator. We specialize in designing, cabling, configuring, and supporting state-of-the-art camera grids, entrance gate controls, biometric scanners, addressable fire safety systems, and server room storage.
              </p>
              <p>
                Our core strength lies in translating complex hardware configurations into reliable, easy-to-manage dashboards for control room operators and facilities managers.
              </p>
            </div>

            {/* Story Visual Box */}
            <div className="about-story-visual">
              <img
                src="/security.jpeg"
                alt="UNISOFTWORLD Security Infrastructure Integration"
                className="about-story-image"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats metrics details */}
      <StatsSection />

      {/* Mission & Vision Section */}
      <section className="section-padding mission-vision-section bg-white-contrast">
        <div className="container">
          <div className="mission-vision-grid">
            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="premium-card mv-card"
            >
              <div className="mv-icon-wrapper mission">
                <Target size={28} />
              </div>
              <h3>Our Mission</h3>
              <p>
                Our mission is to deliver sustainable, secure, and future-ready infrastructure solutions through technical innovation, rigorous reliability, and professional deployment. We aim to convert physical systems into auditable, simple-to-control business assets.
              </p>
            </motion.div>

            {/* Vision */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="premium-card mv-card"
            >
              <div className="mv-icon-wrapper vision">
                <Eye size={28} />
              </div>
              <h3>Our Vision</h3>
              <p>
                To become India's most trusted system integration and security infrastructure partner, leading the NCR region in smart township safety, warehouse monitoring, and cloud-hybrid corporate workspace setups.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="section-padding about-timeline-section">
        <div className="container">
          <SectionTitle
            badge="MILESTONES"
            title="Our Growth History"
            subtitle="Take a look at how we expanded from a software provider into an integrated security and physical network specialist."
            dark={true}
          />

          <div className="timeline-container">
            {timelineData.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6 }}
                className={`timeline-item ${idx % 2 === 0 ? "timeline-left" : "timeline-right"}`}
              >
                <div className="timeline-content-card">
                  <div className="timeline-year">{item.year}</div>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-desc">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section-padding core-values-section">
        <div className="container">
          <SectionTitle
            badge="OUR VALUES"
            title="The Principles That Drive Us"
            subtitle="Every network blueprint we draft and lock controller we install is guided by our dedication to quality and service security."
          />

          <div className="values-grid">
            {values.map((val, idx) => {
              const IconComponent = val.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="premium-card value-card"
                >
                  <div className="value-icon-circle">
                    <IconComponent size={24} />
                  </div>
                  <h3>{val.title}</h3>
                  <p>{val.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Certifications & Registrations Section */}
      <section className="section-padding certifications-section">
        <div className="container">
          <SectionTitle
            badge="COMPLIANCE"
            title="Certifications & Registrations"
            subtitle="Our commitment to quality, compliance, and professional system integration standards."
          />

          <div className="certificates-grid">
            {aboutCertificatesData.map((cert) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="certificate-card"
              >
                <div className="certificate-preview-container">
                  {cert.image ? (
                    <img src={cert.image} alt={cert.title} className="certificate-img-preview" />
                  ) : (
                    <>
                      <FileText className="certificate-preview-icon" size={48} />
                      <span className="certificate-preview-text">Certificate Image Placeholder</span>
                    </>
                  )}
                </div>
                <span className="certificate-subtitle">{cert.subtitle}</span>
                <h3>{cert.title}</h3>
                <p>{cert.description}</p>
                <a
                  href={cert.image}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-view-certificate"
                >
                  View Certificate
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted Brand Partners Section */}
      <section className="section-padding brand-partners-section">
        <div className="container">
          <SectionTitle
            badge="PARTNERS"
            title="Trusted Brand Partners"
            subtitle="We install and integrate trusted Made-in-India security and infrastructure products selected for reliability, performance, and long-term support."
          />

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="india-badge-banner"
          >
            <h4>Proudly Supporting Made-in-India Products</h4>
            <p>
              UNISOFTWORLD prioritizes Indian-manufactured security and infrastructure products wherever possible, helping clients receive reliable solutions while supporting local innovation and manufacturing.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <StaggeredGrid
              brandPartners={brandPartnersData}
              bentoItems={brandPartnersData.slice(0, 3)}
              centerText="MADE IN INDIA"
              showFooter={false}
            />
          </motion.div>
        </div>
      </section>

      {/* CTA section */}
      <CTASection />
    </div>
  );
};

export default About;
