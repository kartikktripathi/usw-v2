export const projectsData = [
  {
    id: "the-laburnum-cctv-amc",
    name: "CCTV AMC for Residential Society - The Laburnum",
    industry: "Residential Township",
    category: "CCTV AMC",
    imageLabel: "The Laburnum Township Gates & Fiber Integration",
    clientProfile: [
      "186 IP Cameras",
      "1 Wifi Camera",
      "7 NVRs",
      "Premium Residential Township",
      "Gurugram - Haryana",
      "24×7 Security Monitoring"
    ],
    challenge: "We were invited to inspect a 10-12 year old CCTV system with numerous offline cameras and failed recording logs. The prior AMC vendor had failed to stabilize the network over 6 months despite replacing multiple hardware units. The focus had been on treating symptoms by swapping equipment rather than finding the actual root causes.",
    solution: "We ran a phase-wise systematic audit. When some cameras still failed, we traced the fault to a waterlogged underground PVC conduit that had deteriorated the copper network cable inside. We obtained approval and replaced this damaged section with a high-capacity optical fiber backbone, completely eliminating packet drops and camera timeouts.",
    outcome: "Successfully restored a complex 10-12 year old surveillance network of 186 cameras with zero downtime. Following 15 days of continuous stable operations, the society initiated a 3-year Annual Maintenance Contract (AMC) with our team.",
    background: "Approximately six months ago, we were invited by the administration of a residential society to inspect their CCTV surveillance system. During the initial inspection, we found that a significant number of cameras were offline, many cameras were not recording, and the overall health of the surveillance system was poor. The existing AMC vendor was also present during the inspection. We learned that they had been awarded the AMC only six months earlier after another vendor had failed to resolve the recurring issues. Despite replacing several hardware components and spending months on troubleshooting, they were unable to stabilize the system. It became evident that the focus had been on replacing equipment rather than identifying the actual root causes.",
    approach: [
      "Performed a complete audit of the CCTV network and equipment.",
      "Categorized issues based on priority.",
      "Resolved faults one phase at a time.",
      "Verified the system after every corrective action before moving to the next issue."
    ],
    approachSummary: "Instead of replacing equipment blindly, we adopted a structured, phase-wise approach. This systematic methodology allowed us to eliminate multiple long-standing problems without unnecessary hardware replacement.",
    investigation: "Even after major improvements, a few cameras continued to experience recording and network issues. Instead of replacing additional equipment, we analyzed the network and identified that most of the recurring faults originated from a single cable route. After obtaining permission from the society administration, we opened the underground cable path for inspection. The investigation revealed the actual root cause: The underground PVC conduit was filled with water. The network cable inside had deteriorated due to prolonged moisture exposure. As a result, data transmission was unstable, causing intermittent camera failures and recording issues.",
    permanentSolution: "To eliminate the problem permanently, we replaced the damaged underground network with an optical fiber backbone. Immediately after fiber installation, network stability improved significantly, transmission speed increased, packet loss was eliminated, and the recurring camera failures stopped completely. For the last 15 days, all 186 CCTV cameras have been operating continuously with stable live view and recording.",
    resultsList: [
      "Successfully restored a complex 10–12 year old CCTV infrastructure.",
      "Identified and resolved the actual root cause instead of treating symptoms.",
      "Achieved stable operation of 186 cameras.",
      "Eliminated recurring network failures through fiber migration.",
      "Increased system reliability and recording performance.",
      "Earned the confidence and appreciation of the society administration."
    ],
    outcomeDetail: "The greatest reward was not just restoring the surveillance system, but earning the trust of the client. Based on the successful execution of the AMC and the long-term stability of the CCTV system, the society administration has initiated the process of signing a 3-year Annual Maintenance Contract (AMC) with our company.",
    keyLearning: "Effective AMC is not about replacing equipment—it is about understanding the system, identifying the true root cause, and delivering a permanent engineering solution."
  },
  {
    id: "garden-estate-cctv-amc",
    name: "CCTV AMC for Residential Society - Garden Estate",
    industry: "Residential Township",
    category: "CCTV AMC",
    imageLabel: "Garden Estate Node switches & Node cabinet",
    clientProfile: [
      "99 IP Cameras",
      "4 NVRs",
      "Premium Residential Township",
      "24×7 Security Monitoring",
      "Gurugram - Haryana"
    ],
    challenge: "Shortly after taking over the AMC, nearly 45-50 IP cameras suddenly went offline, disrupting security. The infrastructure was relatively new, with no visual cable damage. The problem was intermittent: cameras would work normally and then drop off randomly, automatically recovering without manual reboot.",
    solution: "We ran a 3-day continuous monitoring campaign logging IP drop times, fiber nodes, and switch temps. We isolated the root cause: the issue occurred only when ambient temperatures exceeded 42°C, causing a specific switch to become heat-sensitive and lock up, recovering in the evenings. We replaced this switch with a hardened high-temp unit.",
    outcome: "Eliminated the intermittent failure, bringing all 99 cameras permanently online and preventing the client from spending money on replacing clean cables or switches.",
    background: "When we took over the AMC for Garden Estate, all 99 cameras appeared to be functioning normally during the initial inspection. However, within one or two days of taking charge, an unexpected issue occurred. Approximately 45–50 cameras suddenly went offline, severely impacting the surveillance system. The infrastructure was relatively new, and there were no visible cable faults or equipment damage. The issue was intermittent, making it difficult to identify.",
    approach: [
      "Inspecting every network switch individually.",
      "Verifying communication between fiber network nodes.",
      "Monitoring missing IP addresses across the network.",
      "Comparing the status of cameras at different locations.",
      "Observing system behavior over multiple days."
    ],
    approachSummary: "Rather than replacing equipment randomly, we began a systematic, data-driven investigation. We monitored the system around the clock to capture the intermittent state change.",
    investigation: "After 2–3 days of continuous monitoring, we identified a clear pattern: the issue occurred only when the ambient temperature exceeded approximately 42°C. During peak heat, one network switch device became unstable, causing nearly half of the cameras (linked downstream) to lose communication. When the temperature dropped in the evening, the faulty device cooled down and began operating normally again, making the problem appear to resolve itself. This explained why previous inspections had failed to identify the root cause.",
    permanentSolution: "After isolating the suspected switch through systematic temperature and ping testing, we replaced it with an industrial-grade, hardened high-temperature switch unit. Immediately after replacement, all cameras remained online, network communication became stable, and the temperature-related failures disappeared completely.",
    resultsList: [
      "Restored stable operation of all 99 IP cameras.",
      "Eliminated intermittent failures affecting 45–50 cameras.",
      "Identified a hidden temperature-related hardware fault.",
      "Prevented unnecessary replacement of cables, switches, and cameras.",
      "Delivered a permanent solution through root cause analysis."
    ],
    outcomeDetail: "By focusing on diagnosis rather than parts replacement, we saved the society administration substantial equipment replacement costs and brought absolute stability to their camera security systems. They praised our analytical approach.",
    keyLearning: "Intermittent CCTV network failures are often caused by environmental conditions rather than obvious hardware faults. A successful AMC is not measured by how many components are replaced—it is measured by the ability to diagnose the real cause, understand system behavior, and implement a permanent engineering solution."
  },
  {
    id: "bits-n-bytes-cctv-restore",
    name: "CCTV Network Restoration - Bits n Bytes",
    industry: "Manufacturing Factory",
    category: "Factory Infrastructure & CCTV",
    imageLabel: "Bits n Bytes Factory Server Rack & Cabling Layout",
    clientProfile: [
      "Corporate Manufacturing Company - Bits n Bytes (GPS Manufacturing)",
      "New Factory CCTV Installation & Network Infrastructure",
      "Complete CCTV design, installation, and commissioning",
      "Info City, Gurugram",
      "Issue created by internal employee modifications"
    ],
    challenge: "Following the successful handover of a newly designed manufacturing plant surveillance network, the client's internal employee attempted to relocate 15-20 IP cameras. Without expertise, they disrupted the switch hierarchy, causing all relocated cameras to lose communication, prompting an emergency call to our team.",
    solution: "Our engineering team initiated a structured network diagnosis tracing IP routing and PoE switch connections. We identified that the original topology and network pathways had been altered. We systematically traced each IP block, restored correct switch connections, and helped the client properly align the cameras according to the core layout design.",
    outcome: "Diagnosed the failure and brought all 15-20 cameras back online in under 3 hours, preserving network stability and providing key training to the client's staff on topology integrity.",
    background: "We designed and commissioned the complete CCTV infrastructure for a newly established manufacturing facility. The system was operating smoothly after project handover. Later, the client decided to relocate several CCTV cameras to different locations within the factory. Instead of engaging our technical team, the relocation was assigned to an internal employee who did not have the required expertise.",
    approach: [
      "Checking the network switch hierarchy.",
      "Tracing IP communication for each affected camera.",
      "Verifying PoE connectivity and network paths.",
      "Comparing original network designs with current connections."
    ],
    approachSummary: "Our engineers immediately went on-site to run a complete physical and logical diagnostic trace, mapping the altered cabling topology back to our original schematics.",
    investigation: "During troubleshooting, it became clear that the original network topology had been altered and multiple camera connections had been changed without following the designed architecture. Cables had been cross-connected into inappropriate switch ports, causing network loops and overloading PoE power budgets, which knocked out 15-20 IP cameras.",
    permanentSolution: "Using systematic IP tracing and switch-by-switch verification, we isolated and reconnected every affected camera to restore the original network communication structure. Within approximately three hours, all affected cameras were brought back online. After restoring the system, we also assisted the client in relocating the cameras correctly according to the network design, ensuring that future expansion would not affect system stability.",
    resultsList: [
      "Restored operation of 15–20 offline IP cameras.",
      "Completed fault diagnosis and recovery within approximately 3 hours.",
      "Prevented unnecessary replacement of cameras and network equipment.",
      "Assisted the client with proper camera relocation.",
      "Re-established a stable and reliable CCTV network."
    ],
    outcomeDetail: "The system was restored to 100% operational status in record time. We also handed over updated patch records and held a brief session for their on-site technician to avoid future cabling conflicts.",
    keyLearning: "A professionally designed CCTV network should only be modified by trained personnel. Even small changes to camera locations or network connections can disrupt the entire surveillance system if the original network architecture is not maintained. Our expertise lies not only in installing CCTV systems but also in quickly diagnosing complex network issues and restoring operations with minimal downtime."
  }
];
