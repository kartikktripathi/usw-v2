import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, ChevronDown, Wrench, ShieldCheck, FileText, PhoneCall, Headphones } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import CTASection from "../components/CTASection";
import "./pages.css";

const Support = () => {
  const [openFaqIdx, setOpenFaqIdx] = useState(null);

  const supportCards = [
    {
      title: "Technical Support",
      desc: "Direct helpline for urgent camera outages, network drops, or software lockups.",
      icon: Headphones
    },
    {
      title: "AMC Services",
      desc: "Annual Maintenance Contracts with scheduled checkups, cleaning, and prompt repair times.",
      icon: ShieldCheck
    },
    {
      title: "Field Maintenance",
      desc: "On-site troubleshooting, cabling repairs, optical re-splicing, and hardware replacement.",
      icon: Wrench
    },
    {
      title: "Consultation",
      desc: "Upgrade planning, system expansion planning, security reviews, and layout blue-printing.",
      icon: PhoneCall
    },
    {
      title: "Documentation",
      desc: "Full network topology map handovers, VMS manuals, and camera layout records.",
      icon: FileText
    }
  ];

  const faqs = [
    {
      q: "How quickly do you respond?",
      a: "For clients under our Annual Maintenance Contract (AMC), we offer customized Service Level Agreements (SLAs) ranging from 2-hour response windows for critical hardware outages (like central panels or storage hubs) to 24-hour windows for minor adjustments."
    },
    {
      q: "Do you provide AMC?",
      a: "Yes, we provide structured Annual Maintenance Contracts (AMC) for both residential societies and corporate offices. Our AMC includes quarterly preventive cleaning of cameras, checkups on battery/UPS backup systems, cabling tests, storage integrity logs, and unlimited emergency troubleshooting visits."
    },
    {
      q: "Can systems be upgraded?",
      a: "Absolutely. We specialize in system modernization. If you have older analog cameras or Cat5 cabling, we can integrate hybrid DVRs or plan a phased migration to high-definition IP camera networks using Cat6/fiber pathways, often utilizing existing routes to keep costs minimal."
    },
    {
      q: "Do you support existing installations?",
      a: "Yes. We can adopt, evaluate, and maintain electronic security and networking installations set up by previous vendors. Our engineers will perform a thorough baseline audit, identify vulnerabilities, clean up cabling closets, and bring the setup up to industry standards."
    },
    {
      q: "Do you provide training?",
      a: "Yes, complete customer handovers and operator training are standard parts of our delivery. We train your security staff on monitoring, searching records, exporting footage safely, managing locks, and resetting alarm panels, and we provide simplified custom user manuals."
    }
  ];

  const toggleFaq = (idx) => {
    if (openFaqIdx === idx) {
      setOpenFaqIdx(null);
    } else {
      setOpenFaqIdx(idx);
    }
  };

  return (
    <div className="support-page">
      {/* Page Hero */}
      <PageHero
        title="Support Center"
        subtitle="Access client AMC services, request technical site maintenance, or view help files."
        breadcrumbs={[{ label: "Support", active: true }]}
      />

      {/* Support Options Section */}
      <section className="section-padding support-services-section">
        <div className="container">
          <SectionTitle
            badge="SUPPORT CHANNELS"
            title="Service & Maintenance Support"
            subtitle="We maintain a dedicated support desk and experienced field team in Gurgaon to resolve issues promptly."
          />

          <div className="support-options-grid">
            {supportCards.map((card, idx) => {
              const IconComp = card.icon;
              return (
                <div key={idx} className="premium-card support-option-card">
                  <div className="support-icon-wrapper">
                    <IconComp size={20} />
                  </div>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding support-faq-section bg-white-contrast">
        <div className="container">
          <SectionTitle
            badge="FAQ"
            title="Frequently Asked Questions"
            subtitle="Find quick answers to common questions about our maintenance services, AMC conditions, and hardware upgrades."
          />

          <div className="support-faq-wrapper">
            <div className="faq-list">
              {faqs.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`faq-item-card ${isOpen ? "faq-open" : ""}`}
                  >
                    <button
                      onClick={() => toggleFaq(idx)}
                      className="faq-question-trigger"
                      aria-expanded={isOpen}
                    >
                      <span className="faq-question-text">{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className="faq-chevron"
                      />
                    </button>
                    
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.3 }}
                          style={{ overflow: "hidden" }}
                        >
                          <div className="faq-answer-block">
                            <p className="faq-answer-text">{faq.a}</p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Support;
