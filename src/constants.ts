// Portfolio content constants (stats wording updated 3 Dec 2026)
export const PERSONAL_INFO = {
  name: "MD. AMIMUL AHASUN ANAS",
  shortName: "Amimul Ahasun Anas",
  title: "Cyber Security Analyst",
  location: "Dhaka, Bangladesh",
  mobile: "+8801737766907",
  email: "anasamimulahasun@gmail.com",
  linkedin: "https://www.linkedin.com/in/amimulahasunanas/",
  github: "https://github.com/AmimulAhasunAnas",
  cvUrl: "/cv.pdf",
  profile: "Detection engineering for banks. Log onboarding, correlation rules, SOAR playbooks. Tuned against production traffic until the alerts mean something.",
  heroLine: "Banking SOCs run on logs. I build the systems that read them — Splunk and IBM QRadar, end to end.",
};

export const STATS = [
  { value: "20+", label: "Detection & response use cases built" },
  { value: "+35%", label: "Threat detection after use-case tuning" },
  { value: "−40%", label: "False positives after rule tuning" },
  { value: "100+", label: "Servers onboarded to Splunk" },
];

export const SKILL_LEVELS = [
  { name: "Security Information and Event Management (SIEM)", level: 95 },
  { name: "Endpoint Detection and Response (EDR)", level: 92 },
  { name: "Breach and Attack Simulation (BAS)", level: 89 },
  { name: "Threat Hunting", level: 86 },
  { name: "Vulnerability Assessment & Penetration Testing (VAPT)", level: 83 },
  { name: "Deep Packet Inspection", level: 80 },
  { name: "Windows/Linux Administration", level: 77 },
];

export const SKILLS = {
  technical: [
    "Security Information and Event Management (SIEM)",
    "Endpoint Detection and Response (EDR)",
    "Breach and Attack Simulation (BAS)",
    "Threat Hunting",
    "Vulnerability Assessment & Penetration Testing (VAPT)",
    "Deep Packet Inspection",
    "Windows/Linux Administration",
  ],
  tools: [
    "IBM QRadar",
    "Splunk",
    "Wazuh",
    "Alien Vault",
    "Nessus",
    "Burp Suite",
    "Acunetix",
    "Wireshark",
    "Checkpoint Firewall",
    "Picus",
    "Postman",
    "Nmap",
  ],
};

export const EXPERIENCE = [
  {
    company: "Thakral Information Systems Private Limited",
    period: "May 2024 – Present",
    role: "Cyber Security Analyst",
    highlights: [
      "Pubali Bank: QRadar SIEM and CP4S enhanced — hardware upgrades, log source integration.",
      "Berger: Splunk deployed across 100+ servers, plus firewall, switch, router, Microsoft 365 and CrowdStrike logs.",
      "Prime Bank PLC: QRadar QNI, CP4S and SOAR implemented.",
      "IFIC Bank PLC: QRadar SIEM and SOAR enhanced.",
      "5+ security systems integrated into QRadar — Trend Micro, FortiGate, SentinelOne among them.",
      "20+ detection and response use cases built for malware, brute force and insider patterns.",
      "False positives cut 40% through correlation rule and building block tuning.",
    ],
  },
  {
    company: "ThinkEZ Limited",
    period: "November 2023 – May 2024",
    role: "System Engineer, Cyber Security",
    highlights: [
      "EDR, QRadar SIEM and Picus BAS, trained in a cyber range lab.",
      "Threat hunting practised on lab incidents.",
      "Checkpoint Firewall and deep packet inspection, configured hands-on.",
    ],
  },
  {
    company: "ADN Diginet",
    period: "May 2023 – July 2023",
    role: "Data Analytics Trainee",
    highlights: [
      "Datasets scraped and cleaned — 100,000+ records.",
      "10+ Power BI reports and dashboards built.",
    ],
  },
];

export const EDUCATION = [
  {
    institution: "American International University-Bangladesh",
    period: "2019 – 2023",
    degree: "Bachelor of Science in Computer Science Engineering",
    result: "CGPA: 3.19",
  },
  {
    institution: "Joypurhat Govt. College",
    period: "2018",
    degree: "Higher Secondary Certificate | Science",
    result: "GPA: 4.33",
  },
  {
    institution: "R.B Govt. High School, Joypurhat",
    period: "2016",
    degree: "Secondary School Certificate | Science",
    result: "GPA: 4.83",
  },
];

export const CERTIFICATIONS = [
  "Splunk Core Certified Power User",
  "Certified in Cybersecurity (CC) - ISC²",
  "Tenable Vulnerability Management",
  "IBM Cyber Threat Management",
  "Tenable Cloud Security Administrator",
  "CyberOps Associate",
  "Ethical Hacker",
  "Network Defense",
  "Endpoint Security",
  "Cybersecurity Fundamentals",
];

export const PROJECTS = [
  {
    title: "IBM QRadar SIEM and CP4S enhancement, Pubali Bank",
    period: "April 2026 – Present",
    description: "The bank's QRadar and CP4S, rebuilt stronger: hardware upgrade, log sources integrated, detection content tuned.",
    impact: [
      "Increased log processing efficiency by 30%",
      "Enhanced threat detection accuracy by 25%",
      "Reduced average incident response times by 15%",
    ],
  },
  {
    title: "Splunk SIEM deployment, Berger",
    period: "March 2026 – Present",
    description: "Splunk architecture designed, then built. 100+ Windows and Linux servers onboarded, with FortiGate and Sophos firewalls, Microsoft 365, CrowdStrike, switch and router logs.",
    impact: [
      "Increased log processing efficiency by 45%",
      "Enhanced threat detection accuracy by 30%",
      "Reduced average incident response times by 25%",
    ],
  },
  {
    title: "IBM QRadar QNI, CP4S and SOAR implementation, Prime Bank",
    period: "May 2025 – January 2026",
    description: "QRadar QNI, CP4S and SOAR, end to end: hardware sizing, deployment, log onboarding, detection content.",
    impact: [
      "Increased log processing efficiency by 30%",
      "Enhanced threat detection accuracy by 25%",
      "Reduced average incident response times by 15%",
    ],
  },
  {
    title: "IBM QRadar SIEM and SOAR enhancement, IFIC Bank",
    period: "July 2024 – May 2025",
    description: "Log sources integrated, custom parsing rules and use cases built for the bank's environment.",
    tools: ["IBM QRadar", "Trend Micro", "FortiGate", "SentinelOne", "SQL Server", "Cisco Firepower"],
  },
];
