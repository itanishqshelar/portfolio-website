import { motion } from "framer-motion";
import { personalInfo, skills } from "../data/portfolio";
import aboutImg from "../assets/Tanishq-shelar.webp";
import {
    SiPytorch,
    SiTensorflow,
    SiKeras,
    SiOpencv,
    SiLangchain,
    SiScikitlearn,
    SiReact,
    SiJavascript,
    SiTypescript,
    SiHtml5,
    SiNextdotjs,
    SiNodedotjs,
    SiPython,
    SiExpress,
    SiMongodb,
    SiPostgresql,
    SiGit,
    SiDocker,
    SiFigma,
    SiAmazonwebservices,
    SiGooglecloud,
} from "react-icons/si";
import { Bot, Cloud } from "lucide-react";
import "./About.css";

const skillIconMap = {
    "PyTorch": SiPytorch,
    "TensorFlow": SiTensorflow,
    "Keras": SiKeras,
    "Vision Models": SiOpencv,
    "Multi-Agent Systems": Bot,
    "Scikit-learn": SiScikitlearn,
    "LangChain": SiLangchain,
    "React": SiReact,
    "JavaScript": SiJavascript,
    "TypeScript": SiTypescript,
    "HTML/CSS": SiHtml5,
    "Next.js": SiNextdotjs,
    "Node.js": SiNodedotjs,
    "Python": SiPython,
    "Express": SiExpress,
    "MongoDB": SiMongodb,
    "PostgreSQL": SiPostgresql,
    "Git": SiGit,
    "Docker": SiDocker,
    "Figma": SiFigma,
    "AWS": SiAmazonwebservices,
    "Azure": Cloud,
    "GCP": SiGooglecloud,
};

const fadeUp = {
    hidden: { opacity: 0, y: 30 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.1, duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] },
    }),
};

export default function About() {
    const categories = [...new Set(skills.map((s) => s.category))];

    return (
        <section id="about" className="about">
            <div className="about-inner">
                <motion.p
                    className="section-label"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                >
                    About Me
                </motion.p>
                <motion.h2
                    className="section-title"
                    variants={fadeUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    custom={1}
                >
                    A bit about who I am.
                </motion.h2>

                <div className="about-grid">
                    <motion.div
                        className="about-avatar-wrapper"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        custom={2}
                    >
                        <div className="about-avatar-glow" />
                        <img
                            className="about-avatar"
                            src={aboutImg}
                            alt={personalInfo.name}
                            width={280}
                            height={280}
                            loading="lazy"
                            decoding="async"
                        />
                    </motion.div>

                    <motion.div
                        className="about-content"
                        variants={fadeUp}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-80px" }}
                        custom={3}
                    >
                        <p className="about-bio">{personalInfo.bio}</p>

                        <div className="skills-grid-2x2">
                            {["AI/ML", "Backend", "Frontend", "Tools"].map((cat) => (
                                <div key={cat} className="skill-category-group">
                                    <p className="skill-category-title">{cat}</p>
                                    <div className="skills-list">
                                        {skills
                                            .filter((s) => s.category === cat)
                                            .map((skill) => {
                                                const Icon = skillIconMap[skill.name];
                                                return (
                                                    <span className="skill-badge" key={skill.name}>
                                                        {Icon && <Icon className="skill-icon" />}
                                                        {skill.name}
                                                    </span>
                                                );
                                            })}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
