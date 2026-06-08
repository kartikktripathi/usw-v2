import React from "react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ServiceCard from "../components/ServiceCard";
import CTASection from "../components/CTASection";
import { servicesData } from "../data/servicesData";
import "./pages.css";

const Services = () => {
  return (
    <div className="services-page">
      {/* Page Hero */}
      <PageHero
        title="Infrastructure & Integration Services"
        subtitle="Structured fiber backbones, boardroom setups, PA speakers, hybrid storage arrays, and network consulting."
        breadcrumbs={[{ label: "Services", active: true }]}
      />

      {/* Services Catalogue */}
      <section className="section-padding services-list-section">
        <div className="container">
          <SectionTitle
            badge="OUR CAPABILITIES"
            title="Professional IT & Integrations Engineering"
            subtitle="We design clean, robust communication links and smart systems. Sourced, verified, and certified to meet high corporate and industrial demands."
          />

          <div className="card-grid">
            {servicesData.map((service) => (
              <ServiceCard key={service.id} {...service} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection />
    </div>
  );
};

export default Services;
