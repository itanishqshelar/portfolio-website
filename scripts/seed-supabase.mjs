#!/usr/bin/env node
/**
 * seed-supabase.mjs
 * -----------------
 * Seeds all portfolio tables in Supabase with the current static data.
 * Idempotent — uses upsert, safe to re-run.
 *
 * Prerequisites:
 *   1. Create a .env.local file in the project root with:
 *        VITE_SUPABASE_URL=https://xxxx.supabase.co
 *        SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...   ← service role key (not anon)
 *
 *   2. Run the SQL in supabase/migrations/001_portfolio_schema.sql first.
 *
 * Usage:
 *   node scripts/seed-supabase.mjs
 */

import { createClient } from "@supabase/supabase-js";
import { readFileSync } from "fs";
import { resolve, dirname } from "path";
import { fileURLToPath } from "url";

// ── Load env from .env.local ──────────────────────────────────────────────────
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, "../.env.local");

let envVars = {};
try {
  const raw = readFileSync(envPath, "utf-8");
  for (const line of raw.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    envVars[key] = val;
  }
} catch {
  console.error("❌  Could not read .env.local — create it with VITE_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY");
  process.exit(1);
}

const SUPABASE_URL = envVars["VITE_SUPABASE_URL"];
const SERVICE_KEY  = envVars["SUPABASE_SERVICE_ROLE_KEY"];

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error("❌  Missing VITE_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env.local");
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

// ── Data (mirrors src/data/portfolio.js) ────────────────────────────────────
const personalInfo = {
  id: 1,
  name: "Tanishq Shelar",
  role: "Applied AI Engineer",
  tagline: "Turning ideas into intelligent, production-ready AI systems.",
  bio: `I've been passionate about computers for as long as I can remember. Growing up around my father's computer business, I was constantly exposed to hardware, software, and the fast-evolving world of technology. That early environment sparked my curiosity and pushed me to understand how systems work beneath the surface. Over time, that curiosity evolved into building real-world solutions designing, developing, and optimizing systems that solve practical problems. I'm particularly passionate about system design, scalable architectures, and working with emerging technologies to turn ideas into robust, efficient implementations.`,
  avatar: "https://api.dicebear.com/9.x/initials/svg?seed=TS&backgroundColor=0071e3&textColor=ffffff&fontSize=42",
  resume_link: "#",
};

const skills = [
  { name: "PyTorch",              category: "AI/ML" },
  { name: "TensorFlow",           category: "AI/ML" },
  { name: "Keras",                category: "AI/ML" },
  { name: "Vision Models",        category: "AI/ML" },
  { name: "Multi-Agent Systems",  category: "AI/ML" },
  { name: "Scikit-learn",         category: "AI/ML" },
  { name: "LangChain",            category: "AI/ML" },
  { name: "React",                category: "Frontend" },
  { name: "JavaScript",           category: "Frontend" },
  { name: "TypeScript",           category: "Frontend" },
  { name: "HTML/CSS",             category: "Frontend" },
  { name: "Next.js",              category: "Frontend" },
  { name: "Node.js",              category: "Backend" },
  { name: "Python",               category: "Backend" },
  { name: "Express",              category: "Backend" },
  { name: "MongoDB",              category: "Backend" },
  { name: "PostgreSQL",           category: "Backend" },
  { name: "Git",                  category: "Tools" },
  { name: "Docker",               category: "Tools" },
  { name: "Figma",                category: "Tools" },
  { name: "AWS",                  category: "Tools" },
  { name: "Azure",                category: "Tools" },
  { name: "GCP",                  category: "Tools" },
];

const projects = [
  {
    id: 1,
    title: "SmartRAG",
    description: "A RAG system enabling intelligent conversations with documents, images, and audio files. Built with local-first AI models for complete privacy and offline operation.",
    tags: ["Python", "Langchain", "ChromaDB", "Ollama"],
    category: "AI/ML",
    github: "https://github.com/itanishqshelar/SmartRAG",
    live: null,
    sort_order: 1,
  },
  {
    id: 2,
    title: "CSMS",
    description: "CSMS digitizes construction site operations using AI-powered machine learning models. It uses mobile-first platform featuring attendance tracking, daily progress reports, material management, and intelligent risk prediction.",
    tags: ["Javascript", "Python", "Supabase"],
    category: "Full Stack",
    github: "https://github.com/itanishqshelar/csms",
    live: "https://afms-pi.vercel.app/login",
    sort_order: 2,
  },
  {
    id: 3,
    title: "IT Department Website",
    description: "A modern department website featuring event management, gallery, hall of fame, and responsive design with dynamic content from Supabase.",
    tags: ["Next.js", "Supabase", "Framer motion", "CSS"],
    category: "Frontend",
    github: null,
    live: "https://it-apsit.vercel.app/",
    sort_order: 3,
  },
  {
    id: 4,
    title: "FlashfitsAI",
    description: "A modern, AI-powered fashion e-commerce web application built with Next.js, React, and Supabase. Flashfits AI offers a seamless shopping experience with intelligent product recommendations and a sleek, responsive design.",
    tags: ["Node.js", "Supabase", "PostgreSQL"],
    category: "Backend",
    github: "https://github.com/itanishqshelar/Flashfits-AI",
    live: null,
    sort_order: 4,
  },
  {
    id: 5,
    title: "fincoachAI",
    description: "FinCoachAI stands out with its agentic AI coach that dynamically accesses full user financial data (net worth, debt-to-income ratios) and performs real-time web searches for optimal, context-specific products unlike static apps.",
    tags: ["React", "Node.js", "Express.js", "MongoDB(Mongoose ODM)", "ReCharts", "Google Generative AI SDK"],
    category: "Frontend",
    github: "https://github.com/itanishqshelar/fincoachAI-mvp",
    live: null,
    sort_order: 5,
  },
  {
    id: 6,
    title: "PolyLLM - Collective Agentic Intelligence",
    description: "A research-grade multi-model orchestration framework for systematic hallucination detection, peer-review verification, and 2026 AI compliance.",
    tags: ["Python", "FastAPI", " React + Vite", "OpenRouter", "Google Generative AI SDK"],
    category: "AI/ML",
    github: "https://github.com/itanishqshelar/polyllm",
    live: null,
    sort_order: 6,
  },
];

const socialLinks = [
  { id: 1, name: "GitHub",   url: "https://github.com/itanishqshelar",            icon: "Github",   sort_order: 1 },
  { id: 2, name: "LinkedIn", url: "https://www.linkedin.com/in/tanishqshelar",     icon: "Linkedin", sort_order: 2 },
  { id: 3, name: "Twitter",  url: "https://x.com/itanishelar",                     icon: "Twitter",  sort_order: 3 },
  { id: 4, name: "Email",    url: "tanishq.shelar91@gmail.com",                    icon: "Mail",     sort_order: 4 },
];

// ── Seed helpers ──────────────────────────────────────────────────────────────
async function seed(table, rows, label) {
  console.log(`\n⏳  Seeding ${label}...`);
  const { error } = await supabase.from(table).upsert(rows, { onConflict: "id" });
  if (error) {
    console.error(`❌  ${label} seed failed:`, error.message);
  } else {
    console.log(`✅  ${label} seeded (${rows.length} rows)`);
  }
}

// ── Main ─────────────────────────────────────────────────────────────────────
(async () => {
  console.log(`\n🚀  Seeding portfolio to ${SUPABASE_URL}\n`);

  await seed("personal_info", [personalInfo], "personal_info");
  await seed("skills",        skills,         "skills");
  await seed("projects",      projects,       "projects");
  await seed("social_links",  socialLinks,    "social_links");

  console.log("\n🎉  All done! Open your Supabase dashboard to confirm.\n");
})();
