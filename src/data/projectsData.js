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
    outcome: "Successfully restored a complex 10-12 year old surveillance network of 186 cameras with zero downtime. Following 15 days of continuous stable operations, the society initiated a 3-year Annual Maintenance Contract (AMC) with our team."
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
    solution: "We ran a 3-day continuous monitoring campaign logging IP drop times, fiber nodes, and switch temps. We isolated the root cause: the issue occurred only when ambient temperatures exceeded 42°C, causing a specific switch to become heat-sensitive and lock up, recovering in the cooler evenings. We replaced this switch with a hardened high-temp unit.",
    outcome: "Eliminated the intermittent failure, bringing all 99 cameras permanently online and preventing the client from spending money on replacing clean cables or switches."
  },
  {
    id: "bits-n-bytes-cctv-restore",
    name: "Restoring CCTV Network after Unauthorized Camera Relocation",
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
    outcome: "Diagnosed the failure and brought all 15-20 cameras back online in under 3 hours, preserving network stability and providing key training to the client's staff on topology integrity."
  }
];
