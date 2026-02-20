import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ExternalLink, Sparkles, BarChart3, Route } from "lucide-react";
import {
    SiPython,
    SiLangchain,
    SiChromatic,
    SiJavascript,
    SiSupabase,
    SiNextdotjs,
    SiFramer,
    SiCss3,
    SiNodedotjs,
    SiPostgresql,
    SiReact,
    SiExpress,
    SiMongodb,
    SiFastapi,
    SiVite,
    SiGoogle,
} from "react-icons/si";
import { projects } from "../data/portfolio";
import "./Projects.css";

const tagIconMap = {
    "Python": SiPython,
    "Langchain": SiLangchain,
    "ChromaDB": SiChromatic,
    "Ollama": Sparkles,
    "Javascript": SiJavascript,
    "Supabase": SiSupabase,
    "Next.js": SiNextdotjs,
    "Framer motion": SiFramer,
    "CSS": SiCss3,
    "Node.js": SiNodedotjs,
    "PostgreSQL": SiPostgresql,
    "React": SiReact,
    "Express.js": SiExpress,
    "MongoDB(Mongoose ODM)": SiMongodb,
    "ReCharts": BarChart3,
    "Google Generative AI SDK": SiGoogle,
    "FastAPI": SiFastapi,
    " React + Vite": SiVite,
    "OpenRouter": Route,
};



export default function Projects() {
    const categories = ["All", ...new Set(projects.map((p) => p.category))];
    const [activeFilter, setActiveFilter] = useState("All");

    const filtered =
        activeFilter === "All"
            ? projects
            : projects.filter((p) => p.category === activeFilter);

    return (
        <section id="projects" className="projects">
            <div className="projects-inner">
                <div className="projects-header">
                    <motion.p
                        className="section-label"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.5 }}
                    >
                        Projects
                    </motion.p>
                    <motion.h2
                        className="section-title"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ delay: 0.1, duration: 0.5 }}
                    >
                        Things I've built.
                    </motion.h2>
                    <motion.p
                        className="section-subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                    >
                        A collection of projects that showcase my skills and passion for
                        building great software.
                    </motion.p>

                    <motion.div
                        className="projects-filters"
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                    >
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-btn${activeFilter === cat ? " active" : ""}`}
                                onClick={() => setActiveFilter(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </motion.div>
                </div>

                <motion.div className="projects-grid" layout>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <motion.div
                                key={project.id}
                                className="project-card"
                                layout
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{
                                    delay: i * 0.08,
                                    duration: 0.4,
                                    ease: [0.25, 0.46, 0.45, 0.94],
                                }}
                            >

                                <div className="project-card-body">
                                    <h3 className="project-card-title">{project.title}</h3>
                                    <p className="project-card-desc">{project.description}</p>
                                    <div className="project-card-tags">
                                        {project.tags.map((tag) => {
                                            const Icon = tagIconMap[tag];
                                            return (
                                                <span className="project-tag" key={tag}>
                                                    {Icon && <Icon className="project-tag-icon" />}
                                                    {tag}
                                                </span>
                                            );
                                        })}
                                    </div>
                                    {(project.github || project.live) && (
                                        <div className="project-card-links">
                                            {project.github && (
                                                <a
                                                    href={project.github}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="project-link"
                                                >
                                                    <Github size={14} /> Code
                                                </a>
                                            )}
                                            {project.live && (
                                                <a
                                                    href={project.live}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="project-link"
                                                >
                                                    <ExternalLink size={14} /> Live
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
