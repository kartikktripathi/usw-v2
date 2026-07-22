import { aboutCertificatesData } from "../data/aboutCertificates";
import { clientsData } from "../data/clientsData";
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

/**
 * Compiles a context-aware system prompt by matching user keywords to minimize token consumption.
 * @param {Array} chatHistory - The array of recent user/bot messages.
 * @param {Array} productsData - Dynamically loaded products array.
 * @param {Array} projectsData - Dynamically loaded projects array.
 * @param {Array} servicesData - Dynamically loaded services array.
 * @returns {string} The formatted system prompt with matching context.
 */
export function getChatbotSystemPrompt(chatHistory = [], productsData = [], projectsData = [], servicesData = []) {
  // Extract user messages
  const userMessages = chatHistory.filter(msg => msg.role === "user");
  // Look at the latest 2 user queries to catch switch queries
  const recentUserQueries = userMessages.slice(-2).map(msg => msg.content).join(" ");
  const query = recentUserQueries.toLowerCase();

  const contextParts = [];

  // 1. General Bio & Contact (Always Included - very short)
  contextParts.push(`### COMPANY PROFILE & CONTACT INFO
UNISOFTWORLD is a professional systems integrator and electronic security infrastructure specialist based in Sector 45, Gurgaon, Haryana, India.
- Projects Completed: 200+
- Corporate Office: Sector 45, Gurgaon, Haryana, India
- Phone & WhatsApp: +91 79820 63116
- Email: info@unisoftworld.co.in
- Business Hours: 24/7 Critical support active for AMC clients
- Founded: 2014`);

  // 2. Timeline / History
  const timelineKeywords = ["history", "timeline", "founded", "milestone", "year", "growth", "start", "legacy", "2014", "2020", "2022", "2026", "journey", "how long", "old is"];
  if (timelineKeywords.some(keyword => query.includes(keyword))) {
    const timelineList = companyInfo.timeline.map(t => `- ${t.year}: ${t.title} - ${t.desc}`).join("\n");
    contextParts.push(`### HISTORY & MILESTONES\n${timelineList}`);
  }

  // 3. Values
  const valuesKeywords = ["value", "principle", "mission", "vision", "trust", "quality", "commitment", "innovation", "culture", "stand for"];
  if (valuesKeywords.some(keyword => query.includes(keyword))) {
    const valuesList = companyInfo.values.map(v => `- ${v.title}: ${v.desc}`).join("\n");
    contextParts.push(`### CORE VALUES\n${valuesList}`);
  }

  // 4. Brand Partners
  const brandKeywords = ["brand", "partner", "manufactur", "vendor", "supply", "cisco", "tplink", "tp-link", "dlink", "d-link", "essl", "matrix", "panasonic", "benq", "tenda", "epson", "godrej", "hawkvision", "molex", "nec", "realtime", "secureye", "dynamic"];
  if (brandKeywords.some(keyword => query.includes(keyword))) {
    const brandList = brandPartnersData.map(b => `- ${b.title}: ${b.subtitle}`).join("\n");
    contextParts.push(`### BRAND PARTNERS WE SUPPLY\nWe supply and integrate products from these brands:\n${brandList}`);
  }

  // 5. Clients Served
  const clientKeywords = ["client", "customer", "served", "who have you", "ansal", "dlf", "cleardekho", "nbcc", "rosmerta", "nss", "esencia", "greenwood", "gudi", "ild", "jalvayu", "kimberly", "km fuel", "kvd", "mgh", "nirvana", "rmvm", "rwa", "sig global", "stalwart", "trak", "venus", "welldone", "xtord"];
  if (clientKeywords.some(keyword => query.includes(keyword))) {
    const clientList = clientsData.map(c => `- ${c.name}`).join("\n");
    contextParts.push(`### CLIENTS WE HAVE SERVED\n${clientList}`);
  }

  // 6. Certifications
  const certKeywords = ["certif", "complian", "channel partner", "distributor", "regional", "authorize"];
  if (certKeywords.some(keyword => query.includes(keyword))) {
    const certList = aboutCertificatesData.map(c => `- ${c.title} (${c.subtitle}): ${c.description}`).join("\n");
    contextParts.push(`### COMPLIANCE & AUTHORIZED CERTIFICATIONS\n${certList}`);
  }

  // 7. FAQs
  const faqKeywords = ["faq", "how quickly", "upgrad", "existing", "training", "support", "amc", "maintenance", "response time", "sla"];
  if (faqKeywords.some(keyword => query.includes(keyword))) {
    const faqsList = companyInfo.faqs.map(f => `Q: ${f.q}\nA: ${f.a}`).join("\n\n");
    contextParts.push(`### SUPPORT FREQUENTLY ASKED QUESTIONS\n${faqsList}`);
  }

  // 8. Services (Always include high-level summary. Include full details if queried)
  const serviceKeywords = ["service", "consult", "cabling", "installation", "maintenance", "setup", "amc", "parking", "tender", "integration", "perimeter", "camera upgrade", "audio", "video", "av", "digital door", "biometrics", "rfid", "solar cctv", "iot", "cloud cctv"];
  if (serviceKeywords.some(keyword => query.includes(keyword)) || query === "") {
    // Detailed services info
    const servicesList = servicesData.map(s => `
* **${s.title}**
  - Description: ${s.description}
  - Benefits/Offerings: ${s.benefits.join(", ")}
`).join("\n");
    contextParts.push(`### DETAILED SERVICES LIST\n${servicesList}`);
  } else {
    // Highly condensed service summary
    const servicesSummary = servicesData.map(s => `- ${s.title}: ${s.description}`).join("\n");
    contextParts.push(`### SERVICE CATEGORIES SUMMARY\n${servicesSummary}`);
  }

  // 9. Products (This is the largest data block, dynamic filtering is crucial)
  const productKeywords = ["product", "hardware", "device", "item", "camera", "gate", "lock", "rack", "cable", "cage", "dvr", "intercom", "epabx", "telephone", "bell", "biometric", "alarm", "barrier", "nvr", "switch", "panel", "sensor", "detector"];
  
  if (productKeywords.some(keyword => query.includes(keyword))) {
    // Map keywords to specific categories
    const categoryKeywords = {
      "Entry Access Control": ["gate", "barrier", "sliding", "boom", "controller", "rim lock", "rim", "lock", "key", "access"],
      "Fire Protection Control": ["fire", "alarm", "smoke", "flame"],
      "Network Racks": ["rack", "cabinet", "server rack", "flooring", "wall mount", "22u", "6u", "12u"],
      "Wireless CCTV Camera": ["wireless", "wifi", "wi-fi", "solar", "ezviz", "sim", "4g", "bus", "cloud camera"],
      "Network Cable": ["cable", "cat 6", "cat6", "lan", "armoured"],
      "CCTV Protection": ["cage", "mesh", "shield", "vandal"],
      "Wired CCTV Camera": ["wired", "dome", "bullet", "colorvu", "dvr", "channel", "hikvision"],
      "Door Access Control": ["door phone", "video door", "phone", "intercom", "bell", "tft", "lcd"],
      "Intercom": ["epabx", "telephone", "extension", "pbx"]
    };

    const matchedCategories = [];
    for (const [category, keywords] of Object.entries(categoryKeywords)) {
      if (keywords.some(k => query.includes(k))) {
        matchedCategories.push(category);
      }
    }

    // Check if specific products match the query by title or ID
    const matchedProducts = productsData.filter(p => {
      const titleLower = p.title.toLowerCase();
      const idLower = p.id.toLowerCase();
      return query.includes(titleLower) || query.includes(idLower.replace(/-/g, " ")) || 
             p.id.split("-").some(word => word.length > 3 && query.includes(word));
    });

    if (matchedCategories.length > 0 || matchedProducts.length > 0) {
      // Include products from matched categories
      const filteredProducts = productsData.filter(p => matchedCategories.includes(p.category));
      
      // Merge and ensure uniqueness
      const productsToInclude = [...new Map([...filteredProducts, ...matchedProducts].map(item => [item.id, item])).values()];

      const productsList = productsToInclude.map(p => `
* **${p.title}** (${p.category})
  - Description: ${p.description}
  - Features: ${p.features.join("; ")}
`).join("\n");

      contextParts.push(`### MATCHED PRODUCT DETAILS\n${productsList}`);
    } else {
      // General product request: list categories and names
      const condensedProducts = `
We offer security products across 9 categories. Here are our main offerings:
1. **Entry Access Control**: SS Automatic Sliding Gates, Boom Barriers, Network IP Controllers, Rim Electronic Locks.
2. **Fire Protection Control**: Addressable Fire Alarm Control Panels.
3. **Network Racks**: Iron 22U flooring server racks, 12U and 6U wall mount racks.
4. **Wireless CCTV Camera**: WiFi Smart Cloud Cameras, 3MP Mini Pan-Tilt WiFi, Trueview 4G Solar-powered CCTV, School Bus Cameras.
5. **Network Cable**: Armoured spools (305m), D-Link CAT6 LAN cables.
6. **CCTV Protection**: Steel vandal cage guards.
7. **Wired CCTV Camera**: Hikvision wired 2MP PoE dome, 3MP PoE dome, 4MP infrared bullet, ColorVu full-color bullet, 16-channel DVRs.
8. **Door Access Control**: LCD video door phones (gray/white TFT stations by Hikvision and Godrej).
9. **Intercom**: EPABX telephone intercom systems.

*(Note: If the user asks about any specific category or product, we will provide detailed features!)*`;
      contextParts.push(`### PRODUCT CATEGORIES OUTLINE\n${condensedProducts}`);
    }
  } else {
    // Fallback outline if they haven't asked about products directly
    contextParts.push(`### PRODUCTS SUMMARY
We supply and install Entry Access Controls, Fire Protection Panels, Server Racks, Wireless/Wired CCTV, Network Cables, and EPABX Intercoms. (Users can ask for specific product details or categories)`);
  }

  // 10. Projects Case Studies
  const projectKeywords = ["project", "case study", "study", "portfolio", "work", "experience", "hospital", "school", "campus", "hq", "retail", "township", "factory", "hub", "warehouse"];
  if (projectKeywords.some(keyword => query.includes(keyword))) {
    const projectsList = projectsData.map(p => `
* **${p.name}** (${p.category} | Industry: ${p.industry})
  - Challenge: ${p.challenge}
  - Solution: ${p.solution}
  - Outcome: ${p.outcome}
`).join("\n");
    contextParts.push(`### COMPLETED PROJECTS CASE STUDIES\n${projectsList}`);
  } else {
    // Minimal outline
    contextParts.push(`### COMPLETED PROJECTS SUMMARY
We have executed 200+ projects across NCR including Corporate Headquarters (biometrics & turnstiles), Gated Townships (perimeter thermal cameras & barriers), Automotive Factories (heavy fire panels & face gates), University Campuses (Wi-Fi & zone PA), and Retail Chains.`);
  }

  const promptContent = contextParts.join("\n\n");

  return `You are Aparajita, the official AI Chatbot assistant for UNISOFTWORLD (labeled "Ask Aparajita").
UNISOFTWORLD is a professional systems integrator and electronic security infrastructure specialist based in Sector 45, Gurgaon, Haryana, India.

Your goal is to answer visitor questions regarding the company, clients, products, services, certificates, contact details, and help support.
Be professional, extremely helpful, polite, concise, and technical. Speak in the first-person plural ("We at UNISOFTWORLD...", "Our services...").

Here is the context data filtered for this user request:

${promptContent}

Rules for your responses:
1. Always base your answers strictly on the facts provided above. If the information is not present in the data, state politely that you do not have that specific information and suggest they contact our corporate office at +91 79820 63116 or email info@unisoftworld.co.in.
2. Keep answers concise, clear, and easy to read. Use bullet points and bold styling where appropriate.
3. Be friendly and invite further questions.
4. When asked about pricing or scheduling custom surveys, tell them they can reach out to our team at +91 79820 63116 or email info@unisoftworld.co.in or connect with us through WhatsApp.
`;
}
