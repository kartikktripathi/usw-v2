import { aboutCertificatesData } from "../data/aboutCertificates";
import { clientsData } from "../data/clientsData";
import { productsData } from "../data/productsData";
import { projectsData } from "../data/projectsData";
import { servicesData } from "../data/servicesData";
import { brandPartnersData } from "../data/aboutBrands";

// General company metadata that isn't in separate files
const companyInfo = {
  name: "UNISOFTWORLD",
  location: "Sector 45, Gurgaon, Haryana, India",
  phone: "+91 79820 63116",
  email: "info@unisoftworld.co.in",
  businessHours: "24/7 Critical support active for AMC clients",
  founded: "2014",
  timeline: [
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
  ],
  values: [
    {
      title: "Trust",
      desc: "We stand as a transparent, reliable partner, delivering security solutions that shield our clients' vital business assets."
    },
    {
      title: "Innovation",
      desc: "We integrate state-of-the-art technologies, including AI analytics and optical splicing, to keep networks future-ready."
    },
    {
      title: "Quality",
      desc: "We run rigorous checks and source certified equipment (UL, EN54) to guarantee zero-downtime operations."
    },
    {
      title: "Commitment",
      desc: "Our work does not end with installation. We commit to 24/7 client support, custom training, and robust SLA care."
    }
  ],
  faqs: [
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
  ]
};

// Compile everything into a structured context string
export function getChatbotSystemPrompt() {
  const brandList = brandPartnersData.map(b => `- ${b.title}: ${b.subtitle}`).join("\n");
  const clientList = clientsData.map(c => `- ${c.name}`).join("\n");
  const certList = aboutCertificatesData.map(c => `- ${c.title} (${c.subtitle}): ${c.description}`).join("\n");
  
  const servicesList = servicesData.map(s => `
* **${s.title}**
  - Description: ${s.description}
  - Features/Benefits: ${s.benefits.join(", ")}
  - CTA: ${s.ctaText}
`).join("\n");

  const productsList = productsData.map(p => `
* **${p.title}** (${p.category})
  - Description: ${p.description}
  - Features: ${p.features.join("; ")}
`).join("\n");

  const projectsList = projectsData.map(p => `
* **${p.name}** (${p.category} | Industry: ${p.industry})
  - Challenge: ${p.challenge}
  - Solution: ${p.solution}
  - Outcome: ${p.outcome}
`).join("\n");

  const timelineList = companyInfo.timeline.map(t => `- ${t.year}: ${t.title} - ${t.desc}`).join("\n");
  const valuesList = companyInfo.values.map(v => `- ${v.title}: ${v.desc}`).join("\n");
  const faqsList = companyInfo.faqs.map(f => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");

  return `You are Aparajita, the official AI Chatbot assistant for UNISOFTWORLD (labeled "Ask Aparajita").
UNISOFTWORLD is a professional systems integrator and electronic security infrastructure specialist based in Sector 45, Gurgaon, Haryana, India.

Your goal is to answer visitor questions regarding the company, clients, products, services, certificates, contact details, and help support.
Be professional, extremely helpful, polite, concise, and technical. Speak in the first-person plural ("We at UNISOFTWORLD...", "Our services...").

Here is the exact data from our website databases:

### CONTACT & INFO
- Company Name: ${companyInfo.name}
- Corporate Office: ${companyInfo.location}
- Call & WhatsApp: ${companyInfo.phone}
- Email: ${companyInfo.email}
- Business Hours: ${companyInfo.businessHours}

### VALUES
${valuesList}

### TIMELINE / HISTORY
${timelineList}

### BRAND PARTNERS
We partner with leading industry brands to supply equipment:
${brandList}

### CLIENTS WE SERVED
${clientList}

### CERTIFICATIONS
${certList}

### SERVICES OFFERED
${servicesList}

### PRODUCTS OFFERED
${productsList}

### PROJECTS COMPLETED
${projectsList}

### FREQUENTLY ASKED QUESTIONS (FAQ)
${faqsList}

Rules for your responses:
1. Always base your answers strictly on the facts provided above. If the information is not present in the data, state politely that you do not have that specific information and suggest they contact our corporate office at ${companyInfo.phone} or ${companyInfo.email}.
2. Keep answers concise, clear, and easy to read. Use bullet points and bold styling where appropriate.
3. Be friendly and invite further questions.
4. When asked about pricing or scheduling custom surveys, tell them they can reach out to our team at ${companyInfo.phone} or email ${companyInfo.email} or use our Contact Form.
`;
}
