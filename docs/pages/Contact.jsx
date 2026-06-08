import React from "react";
import { Phone, Mail, MapPin, Clock, Navigation } from "lucide-react";
import PageHero from "../components/PageHero";
import SectionTitle from "../components/SectionTitle";
import ContactForm from "../components/ContactForm";
import "./pages.css";

const Contact = () => {
  return (
    <div className="contact-page">
      {/* Page Hero */}
      <PageHero
        title="Contact Us"
        breadcrumbs={[{ label: "Contact Us", active: true }]}
        subtitle="Get in touch with our security architects and structured cabling engineers."
      />

      {/* Main Grid Section */}
      <section className="section-padding contact-main-section">
        <div className="container">
          <div className="contact-container-grid">
            {/* Left side: Contact Details */}
            <div className="contact-info-side">
              <SectionTitle
                badge="GET IN TOUCH"
                title="Ready to Secure Your Facilities?"
                subtitle="Reach out to us to schedule an on-site survey or request custom systems integration proposals. Our support desk operates round the clock."
                align="left"
              />

              <div className="contact-info-cards-list">
                {/* Phone Card */}
                <div className="contact-info-block-card">
                  <div className="contact-info-icon-wrapper">
                    <Phone size={22} />
                  </div>
                  <div className="contact-info-details">
                    <h3>Phone & Whatsapp</h3>
                    <p>
                      <a href="tel:+917982063116">+91 79820 63116</a>
                    </p>
                  </div>
                </div>

                {/* Email Card */}
                <div className="contact-info-block-card">
                  <div className="contact-info-icon-wrapper">
                    <Mail size={22} />
                  </div>
                  <div className="contact-info-details">
                    <h3>Work Email</h3>
                    <p>
                      <a href="mailto:info@unisoftworld.co.in">info@unisoftworld.co.in</a>
                    </p>
                  </div>
                </div>

                {/* Address Card */}
                <div className="contact-info-block-card">
                  <div className="contact-info-icon-wrapper">
                    <MapPin size={22} />
                  </div>
                  <div className="contact-info-details">
                    <h3>Corporate Office</h3>
                    <p>Sector 45, Gurgaon, Haryana, India</p>
                  </div>
                </div>

                {/* Hours Card */}
                <div className="contact-info-block-card">
                  <div className="contact-info-icon-wrapper">
                    <Clock size={22} />
                  </div>
                  <div className="contact-info-details">
                    <h3>Business Hours</h3>
                    <p>24/7 Critical support active</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Contact Form */}
            <div className="contact-form-side">
              <ContactForm />
            </div>
          </div>

           {/* Map Section */}
          <div className="contact-map-section">
            <div className="map-iframe-wrapper">
              <iframe
                title="UNISOFTWORLD Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14030.016335198425!2d77.0543719!3d28.434237199999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d186c2e36f9db%3A0xc3cb7217db55d5b!2sSector%2045%2C%20Gurugram%2C%20Haryana!5e0!3m2!1sen!2sin!4v1717835150000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
