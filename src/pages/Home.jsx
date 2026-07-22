import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Shield, ShieldAlert, Cpu, Camera, Lock, Volume2, ArrowRight, CheckCircle, Award, Users, Settings, PhoneCall, HelpCircle, HardDrive } from "lucide-react";
import SectionTitle from "../components/SectionTitle";
import StatsSection from "../components/StatsSection";
import ProductCard from "../components/ProductCard";
import ServiceCard from "../components/ServiceCard";
import ProjectCard from "../components/ProjectCard";
import CTASection from "../components/CTASection";
import LogoSlider from "../components/LogoSlider";
import HeroSlider from "../components/HeroSlider";
import { clientsData } from "../data/clientsData";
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
      animation: "spin-home 1s linear infinite"
    }} />
    <style>{`
      @keyframes spin-home {
        to { transform: rotate(360deg); }
      }
    `}</style>
  </div>
);

const Home = () => {
  const handleRequestDemo = () => {
    console.log("Integrate later");
  };

  const { products, services, projects, loading } = useData();

  // Previews: take the first few from our data files
  const featuredProducts = products.slice(0, 6);
  const featuredServices = services.slice(0, 6);
  const featuredProjects = projects.slice(0, 3);

  const coreSpecialties = [
    { title: "Integrated Security", icon: Shield, desc: "Unified systems combining access barriers, alarms, and visitor screening." },
    { title: "IT Infrastructure", icon: Cpu, desc: "High-speed copper/fiber networks, server racks, and data storage backbones." },
    { title: "Surveillance Systems", icon: Camera, desc: "Enterprise IP and thermal camera configurations with AI-assisted video management." },
    { title: "Access Control", icon: Lock, desc: "Biometrics, face readers, and smart card credentials tracking entry points." },
    { title: "Fire Protection", icon: ShieldAlert, desc: "Addressable EN54 warning panels, smoke sensors, and PA audio links." },
    { title: "Audio Video Systems", icon: Volume2, desc: "Interactive display walls, boardroom automation, and auditorium acoustics." }
  ];

  const whyChooseUsFeatures = [
    { title: "100% Secure Solutions", desc: "Rigorous industry protocols and fail-safes are integrated into every design.", icon: Shield },
    { title: "Competitive Pricing", desc: "We provide high-value, transparent integration budgets for optimal ROI.", icon: Settings },
    { title: "Experienced Engineers", desc: "Our team boasts decades of combined technical deployment capabilities.", icon: Award },
    { title: "Latest Technology", desc: "Access to next-gen AI-driven camera analytics and state-of-the-art fiber optics.", icon: Cpu },
    { title: "Customer Training", desc: "Complete post-installation handovers and operational training modules.", icon: Users },
    { title: "Rapid Support", desc: "Guaranteed support SLA response windows, available 24/7.", icon: PhoneCall },
    { title: "Professional Consultation", desc: "Free initial site survey, risk analysis, and infrastructure assessment.", icon: HelpCircle },
    { title: "Custom System Design", desc: "Tailored blueprinted designs fit to your specific layout requirements.", icon: HardDrive }
  ];

  return (
    <div className="home-page">
      {/* SECTION 1 - HERO */}
      <section className="home-hero dark-section">
        <div className="hero-grid-pattern"></div>
        <div className="container hero-container-grid">
          {/* Left Hero Details */}
          <div className="hero-left">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="badge badge-accent hero-badge"
            >
              Enterprise Systems Integrator
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="hero-main-title"
            >
              Integrated Security & <br />
              <span className="text-glow">IT Infrastructure</span> Solutions
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="hero-description-text"
            >
              Professional CCTV, Access Control, Networking, Fire Safety and Smart Infrastructure Integrations for Enterprises, Industries and Residential Communities.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="hero-actions-container"
            >
              <Link to="/contact" className="btn btn-primary btn-lg">
                Get Site Survey
              </Link>
            </motion.div>
          </div>

          {/* Right Hero Visuals */}
          <div className="hero-right">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="hero-image-card"
            >
              {/* Looping Project Image Slider */}
              <HeroSlider />

              {/* Floating Trust Badges */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="floating-badge badge-1"
              >
                <div className="badge-bullet"></div>
                <div>
                  <h4>12+ Years</h4>
                  <p>Business Experience</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.55 }}
                className="floating-badge badge-2"
              >
                <div className="badge-bullet accent"></div>
                <div>
                  <h4>200+ Projects</h4>
                  <p>Successful Deliveries</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="floating-badge badge-3"
              >
                <div className="badge-bullet glow"></div>
                <div>
                  <h4>24/7 Support</h4>
                  <p>Always Operational</p>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SECTION 2 - TRUST METRICS */}
      <StatsSection />

      {/* SECTION 3 - WHAT WE DO */}
      <section className="section-padding what-we-do-section">
        <div className="container">
          <SectionTitle
            badge="WHAT WE DO"
            title="Comprehensive Technology Integration"
            subtitle="UNISOFTWORLD helps organizations design, implement and maintain integrated security, networking and infrastructure systems that improve safety, efficiency and operational visibility."
          />

          <div className="bento-grid">
            {coreSpecialties.map((specialty, idx) => {
              const IconComp = specialty.icon;
              // Asymmetric bento grid span layout
              let colSpanClass = "bento-col-4";
              if (idx === 0) colSpanClass = "bento-col-8";
              if (idx === 5) colSpanClass = "bento-col-12";
              
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.05 }}
                  className={`bento-card bento-specialty-card ${colSpanClass}`}
                >
                  <div className="bento-card-bg-glow"></div>
                  <div>
                    <div className="bento-specialty-icon-wrapper">
                      <IconComp size={24} className="specialty-icon" />
                    </div>
                    <h3>{specialty.title}</h3>
                    <p>{specialty.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 4 - PRODUCTS PREVIEW */}
      <section className="section-padding products-preview-section bg-white-contrast">
        <div className="container">
          <div className="preview-header-flex">
            <SectionTitle
              badge="PRODUCTS PREVIEW"
              title="Featured Security Products"
              subtitle="Explore our advanced range of electronic security and perimeter access hardware, sourced from leading international brands."
              align="left"
            />
            <Link to="/services-products#products" className="btn btn-secondary link-action-btn">
              View All Products
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="card-grid-3">
              {featuredProducts.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 5 - SERVICES PREVIEW */}
      <section className="section-padding services-preview-section">
        <div className="container">
          <div className="preview-header-flex">
            <SectionTitle
              badge="SERVICES PREVIEW"
              title="Infrastructure & Cabling Services"
              subtitle="From local networks to smart boardroom setups, we deliver clean, structured and verified infrastructure services."
              align="left"
            />
            <Link to="/services-products" className="btn btn-secondary link-action-btn">
              View All Services
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="card-grid-3">
              {featuredServices.map((service) => (
                <ServiceCard key={service.id} {...service} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6 - WHY CHOOSE US */}
      <section className="section-padding why-choose-us-section bg-white-contrast">
        <div className="container">
          <SectionTitle
            badge="WHY CHOOSE US"
            title="Built on Trust, Engineered for Excellence"
            subtitle="We distinguish ourselves through high-level consultation, quality execution, and a commitment to post-implementation support."
          />

          <div className="why-choose-staggered light-line-container">
            <div className="light-line-vertical"></div>
            {whyChooseUsFeatures.map((feature, idx) => {
              const IconComponent = feature.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: (idx % 2) * 0.1 }}
                  className="why-staggered-row"
                >
                  <div className="why-staggered-visual">
                    <div className="why-staggered-icon-circle">
                      <IconComponent size={32} />
                    </div>
                  </div>
                  <div className="why-staggered-info">
                    <div className="why-staggered-num">0{idx + 1}</div>
                    <h3>{feature.title}</h3>
                    <p>{feature.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 7 - PROJECTS SHOWCASE */}
      <section className="section-padding projects-showcase-section">
        <div className="container">
          <div className="preview-header-flex">
            <SectionTitle
              badge="PROJECTS SHOWCASE"
              title="Recent Deployments & Case Studies"
              subtitle="Explore actual project setups demonstrating our capability to deliver reliable integrated infrastructure results."
              align="left"
            />
            <Link to="/projects" className="btn btn-secondary link-action-btn">
              Explore All Case Studies
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <LoadingSpinner />
          ) : (
            <div className="projects-list">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} {...project} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 8 - CLIENTS */}
      <section className="section-padding-large clients-logo-section bg-white-contrast">
        <div className="container">
          <SectionTitle
            badge="OUR CLIENTS"
            title="Trusted By Leading Organizations"
            subtitle="We partner with corporate parks, logistics hubs, and premium residential spaces across India to deliver secure systems."
          />

          <div className="home-logo-slider-wrapper">
            <LogoSlider
              logos={clientsData.map((client) => (
                <div key={client.id} className="client-logo-element">
                  <img src={client.logo} alt={client.name} className="client-logo-img" />
                </div>
              ))}
              speed={50}
              pauseOnHover={true}
            />
          </div>
        </div>
      </section>

      {/* SECTION 9 - CTA */}
      <CTASection />
    </div>
  );
};

export default Home;
