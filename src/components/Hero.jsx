import { motion } from "framer-motion";
import { ArrowDown, FileText } from "lucide-react";
import pfp from "../assets/portfolio-pfp.webp";
import "./Hero.css";

// ── SVG Liquid-Glass distortion filter ──────────────────────────────────────
const GlassFilter = () => (
    <svg style={{ display: "none" }} aria-hidden="true">
        <filter
            id="glass-distortion"
            x="0%" y="0%" width="100%" height="100%"
            filterUnits="objectBoundingBox"
        >
            <feTurbulence
                type="fractalNoise"
                baseFrequency="0.001 0.005"
                numOctaves="1"
                seed="17"
                result="turbulence"
            />
            <feComponentTransfer in="turbulence" result="mapped">
                <feFuncR type="gamma" amplitude="1" exponent="10" offset="0.5" />
                <feFuncG type="gamma" amplitude="0" exponent="1" offset="0" />
                <feFuncB type="gamma" amplitude="0" exponent="1" offset="0.5" />
            </feComponentTransfer>
            <feGaussianBlur in="turbulence" stdDeviation="3" result="softMap" />
            <feSpecularLighting
                in="softMap"
                surfaceScale="5"
                specularConstant="1"
                specularExponent="100"
                lightingColor="white"
                result="specLight"
            >
                <fePointLight x="-200" y="-200" z="300" />
            </feSpecularLighting>
            <feComposite
                in="specLight"
                operator="arithmetic"
                k1="0" k2="1" k3="1" k4="0"
                result="litImage"
            />
            <feDisplacementMap
                in="SourceGraphic"
                in2="softMap"
                scale="200"
                xChannelSelector="R"
                yChannelSelector="G"
            />
        </filter>
    </svg>
);

// ── Reusable liquid-glass panel ──────────────────────────────────────────────
const GlassPanel = ({ children, className = "", style = {} }) => (
    <div className={`glass-panel ${className}`} style={style}>
        {/* distortion + blur layer */}
        <div className="glass-layer glass-blur" />
        {/* white tint */}
        <div className="glass-layer glass-tint" />
        {/* inner highlight border */}
        <div className="glass-layer glass-border" />
        {/* actual content */}
        <div className="glass-content">{children}</div>
    </div>
);

export default function Hero({ personalInfo }) {
    const scrollToProjects = () =>
        document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });

    const scrollToContact = () =>
        document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });

    return (
        <section id="hero" className="hero">
            <GlassFilter />

            <motion.div
                className="hero-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
                {/* Profile picture */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1, duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <GlassPanel className="hero-pfp-panel">
                        <img src={pfp} alt={personalInfo.name} className="hero-pfp-img" />
                    </GlassPanel>
                </motion.div>

                {/* Name + role card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.7 }}
                >
                    <GlassPanel className="hero-name-panel">
                        <p className="hero-greeting">Hello, I'm</p>
                        <h1 className="hero-name">{personalInfo.name}</h1>
                        <p className="hero-role">{personalInfo.role}</p>
                    </GlassPanel>
                </motion.div>

                {/* Tagline card */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.6 }}
                >
                    <GlassPanel className="hero-tagline-panel">
                        <p className="hero-tagline">{personalInfo.tagline}</p>
                    </GlassPanel>
                </motion.div>

                {/* Buttons */}
                <motion.div
                    className="hero-buttons"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                >
                    <GlassPanel
                        className="hero-btn-glass hero-btn-primary-glass"
                        style={{ cursor: "pointer" }}
                    >
                        <button className="hero-btn-primary" onClick={scrollToProjects}>
                            View My Work
                            <ArrowDown size={16} />
                        </button>
                    </GlassPanel>

                    <GlassPanel
                        className="hero-btn-glass hero-btn-secondary-glass"
                        style={{ cursor: "pointer" }}
                    >
                        <button className="hero-btn-secondary" onClick={scrollToContact}>
                            <FileText size={16} />
                            Get in Touch
                        </button>
                    </GlassPanel>
                </motion.div>
            </motion.div>

            {/* Scroll hint */}
            <div className="hero-scroll-hint">
                <span>Scroll</span>
                <div className="scroll-line" />
            </div>
        </section>
    );
}
