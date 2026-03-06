export const personalInfo = {
  name: "Tanishq Shelar",
  role: "Applied AI Engineer",
  tagline: "Turning ideas into intelligent, production-ready AI systems.",
  bio: `I’ve been passionate about computers for as long as I can remember. 
  Growing up around my father’s computer business, 
  I was constantly exposed to hardware, software, and the fast-evolving world of technology. 
  That early environment sparked my curiosity and pushed me to understand how systems work beneath the surface. Over time, 
  that curiosity evolved into building real-world solutions designing, developing, and optimizing systems that solve practical problems.
  I’m particularly passionate about system design, scalable architectures, and working with emerging technologies to turn ideas into robust, efficient implementations.
`,
  avatar: "https://api.dicebear.com/9.x/initials/svg?seed=TS&backgroundColor=0071e3&textColor=ffffff&fontSize=42",
  resumeLink: "#",
};

export const skills = [
  { name: "PyTorch", category: "AI/ML" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "Keras", category: "AI/ML" },
  { name: "Vision Models", category: "AI/ML" },
  { name: "Multi-Agent Systems", category: "AI/ML" },
  { name: "Scikit-learn", category: "AI/ML" },
  { name: "LangChain", category: "AI/ML" },
  { name: "React", category: "Frontend" },
  { name: "JavaScript", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "HTML/CSS", category: "Frontend" },
  { name: "Next.js", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Backend" },
  { name: "Express", category: "Backend" },
  { name: "MongoDB", category: "Backend" },
  { name: "PostgreSQL", category: "Backend" },
  { name: "Git", category: "Tools" },
  { name: "Docker", category: "Tools" },
  { name: "Figma", category: "Tools" },
  { name: "AWS", category: "Tools" },
  { name: "Azure", category: "Tools" },
  { name: "GCP", category: "Tools" },
];

export const projects = [
  {
    id: 1,
    title: "SmartRAG",
    description:
      "A RAG system enabling intelligent conversations with documents, images, and audio files. Built with local-first AI models for complete privacy and offline operation.",
    tags: ["Python", "Langchain", "ChromaDB", "Ollama"],
    category: "AI/ML",
    github: "https://github.com/itanishqshelar/SmartRAG",
  },
  {
    id: 2,
    title: "CSMS",
    description:
      "CSMS digitizes construction site operations using AI-powered machine learning models. It uses mobile-first platform featuring attendance tracking, daily progress reports, material management, and intelligent risk prediction.",
    tags: ["Javascript", "Python", "Supabase",],
    category: "Full Stack",
    github: "https://github.com/itanishqshelar/csms",
    live: "https://afms-pi.vercel.app/login",
  },
  {
    id: 3,
    title: "IT Department Website",
    description:
      "A modern department website featuring event management, gallery, hall of fame, and responsive design with dynamic content from Supabase.",
    tags: ["Next.js", "Supabase", "Framer motion", "CSS"],
    category: "Frontend",
    live: "https://it-apsit.vercel.app/"

  },
  {
    id: 4,
    title: "FlashfitsAI",
    description:
      "A modern, AI-powered fashion e-commerce web application built with Next.js, React, and Supabase. Flashfits AI offers a seamless shopping experience with intelligent product recommendations and a sleek, responsive design.",
    tags: ["Node.js", "Supabase", "PostgreSQL"],
    category: "Backend",
    github: "https://github.com/itanishqshelar/Flashfits-AI",

  },
  {
    id: 5,
    title: "fincoachAI",
    description:
      "FinCoachAI stands out with its agentic AI coach that dynamically accesses full user financial data (net worth, debt-to-income ratios) and performs real-time web searches for optimal, context-specific products unlike static apps.",
    tags: ["React", "Node.js", "Express.js", "MongoDB(Mongoose ODM)", "ReCharts", "Google Generative AI SDK"],
    category: "Frontend",
    github: "https://github.com/itanishqshelar/fincoachAI-mvp",

  },
  {
    id: 6,
    title: "PolyLLM - Collective Agentic Intelligence",
    description:
      "A research-grade multi-model orchestration framework for systematic hallucination detection, peer-review verification, and 2026 AI compliance.",
    tags: ["Python", "FastAPI", " React + Vite", "OpenRouter", "Google Generative AI SDK"],
    category: "AI/ML",
    github: "https://github.com/itanishqshelar/polyllm",

  },
];

export const socialLinks = [
  { name: "GitHub", url: "https://github.com/itanishqshelar", icon: "Github" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/tanishqshelar", icon: "Linkedin" },
  { name: "Twitter", url: "https://x.com/itanishelar", icon: "Twitter" },
  { name: "Email", url: "tanishq.shelar91@gmail.com", icon: "Mail" },
];

export const navLinks = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];
