import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import { personalInfo } from "../data/portfolio";
import pfp from "../assets/portfolio-pfp.webp";
import "./Hero.css";

export default function Hero() {
    const scrollToProjects = () => {
        document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
    };

    const scrollToContact = () => {
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <section id="hero" className="hero">
            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                <motion.div
                    className="hero-pfp"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <img src={pfp} alt={personalInfo.name} />
                </motion.div>

                <motion.p
                    className="hero-greeting"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                >
                    Hello, I'm
                </motion.p>

                <motion.h1
                    className="hero-name"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.7 }}
                >
                    {personalInfo.name}
                </motion.h1>

                <motion.p
                    className="hero-role"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    {personalInfo.role}
                </motion.p>

                <motion.p
                    className="hero-tagline"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    {personalInfo.tagline}
                </motion.p>

                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.6 }}
                >
                    <button className="hero-btn-primary" onClick={scrollToProjects}>
                        View My Work
                        <ArrowDown size={16} />
                    </button>
                    <button className="hero-btn-secondary" onClick={scrollToContact}>
                        <FileText size={16} />
                        Get in Touch
                    </button>
                </motion.div>
            </motion.div>

            <div className="hero-scroll-hint">
                <span>Scroll</span>
                <div className="scroll-line" />
            </div>
        </section>
    );
}
