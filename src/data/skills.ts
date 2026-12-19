import type { SkillCategory } from "@/types/portfolio";

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    label: "Programming",
    shortLabel: "Programming",
    accentHex: "#38bdf8",
    summary: "Core systems, scripting, and strongly typed application languages.",
    connectedTo: ["aiml", "development", "other"],
    items: [
      { name: "C", projects: ["Academic Foundations"] },
      { name: "Python", projects: ["ChainTrace", "Farmer Advisory Chatbot"] },
      {
        name: "TypeScript",
        projects: [
          "ChainTrace",
          "MediNova",
          "DisasterConnect AI",
          "FinTrack",
          "TaxSaathi",
          "Stack & Bounce",
        ],
      },
      {
        name: "JavaScript",
        projects: [
          "Smart City Issue Reporter",
          "TaxSaathi",
          "Farmer Advisory Chatbot",
        ],
      },
      {
        name: "SQL",
        projects: [
          "ChainTrace",
          "Smart City Issue Reporter",
          "Farmer Advisory Chatbot",
        ],
      },
      {
        name: "HTML5 & CSS3",
        projects: [
          "Smart City Issue Reporter",
          "ChainTrace",
          "DisasterConnect AI",
          "TaxSaathi",
        ],
      },
    ],
  },
  {
    id: "aiml",
    label: "AI / ML",
    shortLabel: "AI / ML",
    accentHex: "#a78bfa",
    summary: "Applied AI integrations, speech transcription, image workflows, and graph analysis.",
    connectedTo: ["programming", "development", "other"],
    items: [
      {
        name: "Google Gemini API",
        projects: ["Farmer Advisory Chatbot", "Stack & Bounce"],
      },
      {
        name: "OpenAI API & Whisper",
        projects: ["Farmer Advisory Chatbot"],
      },
      {
        name: "NetworkX Graph Analysis",
        projects: ["ChainTrace"],
      },
      {
        name: "7-Signal Attribution Scoring",
        projects: ["ChainTrace"],
      },
      {
        name: "Crop Image Processing",
        projects: ["Farmer Advisory Chatbot"],
      },
      {
        name: "Pandas & NumPy",
        projects: ["Farmer Advisory Chatbot"],
      },
    ],
  },
  {
    id: "development",
    label: "Development",
    shortLabel: "Development",
    accentHex: "#60a5fa",
    summary: "Full-stack web frameworks, 3D graphics, REST APIs, and relational/graph databases.",
    connectedTo: ["programming", "aiml", "tools"],
    items: [
      { name: "Next.js & React", projects: ["ChainTrace", "AFFAN.DEV", "MediNova", "FinTrack", "TaxSaathi"] },
      { name: "Tailwind CSS", projects: ["ChainTrace", "MediNova", "DisasterConnect AI", "FinTrack", "TaxSaathi"] },
      { name: "Three.js & React Three Fiber", projects: ["MediNova", "AFFAN.DEV"] },
      { name: "Framer Motion & GSAP", projects: ["ChainTrace", "MediNova", "DisasterConnect AI", "AFFAN.DEV"] },
      { name: "FastAPI & Flask", projects: ["ChainTrace", "Farmer Advisory Chatbot"] },
      { name: "Node.js & Express.js", projects: ["Smart City Issue Reporter", "TaxSaathi", "Stack & Bounce"] },
      { name: "PostgreSQL, MySQL & Neo4j", projects: ["ChainTrace", "Smart City Issue Reporter"] },
      { name: "Supabase, Firebase & Redis", projects: ["MediNova", "DisasterConnect AI", "FinTrack", "ChainTrace"] },
      { name: "Cytoscape.js, Leaflet & Phaser 3", projects: ["ChainTrace", "MediNova", "DisasterConnect AI", "Stack & Bounce"] },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    shortLabel: "Tools",
    accentHex: "#38bdf8",
    summary: "Daily engineering environment, version control, containers, and cloud deployment.",
    connectedTo: ["development", "programming", "other"],
    items: [
      { name: "VS Code", projects: ["Daily Development Environment"] },
      { name: "Git", projects: ["All Repositories"] },
      { name: "GitHub", projects: ["All Repositories"] },
      { name: "Docker & Docker Compose", projects: ["ChainTrace", "Farmer Advisory Chatbot"] },
      { name: "Vite", projects: ["MediNova", "DisasterConnect AI", "FinTrack", "TaxSaathi", "Stack & Bounce"] },
      { name: "Vercel", projects: ["ChainTrace", "FinTrack", "TaxSaathi", "AFFAN.DEV"] },
      { name: "Pytest & ESLint", projects: ["ChainTrace", "TypeScript Projects"] },
    ],
  },
  {
    id: "other",
    label: "Security & Systems",
    shortLabel: "Security",
    accentHex: "#8b5cf6",
    summary: "Blockchain forensics, cryptographic verification, and resilient system architecture.",
    connectedTo: ["programming", "aiml", "tools"],
    items: [
      { name: "Blockchain Forensics & VASP Attribution", projects: ["ChainTrace"] },
      { name: "Web3.py (EVM & TRON Analysis)", projects: ["ChainTrace"] },
      { name: "SHA-256 Evidentiary Seals (Sec 65B)", projects: ["ChainTrace"] },
      { name: "HTTP-Only JWT Auth & RBAC", projects: ["ChainTrace", "Smart City Issue Reporter"] },
      { name: "Celery Async Task Queues", projects: ["ChainTrace"] },
      { name: "ReportLab PDF Dossier Generation", projects: ["ChainTrace"] },
    ],
  },
];
