import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";
import { socialLinks } from "../data/portfolio";
import memojiImg from "../assets/tanishq-mememojis.webp";
import "./Contact.css";

const iconMap = {
    Github,
    Linkedin,
    Twitter,
    Mail,
};

export default function Contact() {
    return (
        <section id="contact" className="contact">
            <div className="contact-inner">
                <div className="contact-grid">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ delay: 0.1, duration: 0.6 }}
                    >
                        <p className="section-label">Contact</p>
                        <h2 className="section-title">Let's work together.</h2>
                        <p className="section-subtitle">
                            Have a project in mind or just want to say hello? I'd love to
                            hear from you.
                        </p>

                        <p className="contact-info-text">
                            Whether you're looking for a developer to join your team, want to
                            collaborate on a project, or just want to connect — my inbox is
                            always open.
                        </p>

                        <a href="tanishq.shelar91@gmail.com" className="contact-email-link">
                            <Mail size={18} />
                            tanishq.shelar91@gmail.com
                        </a>

                        <div className="contact-socials">
                            {socialLinks.map((link) => {
                                const Icon = iconMap[link.icon];
                                return (
                                    <a
                                        key={link.name}
                                        href={link.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="social-link"
                                        aria-label={link.name}
                                        title={link.name}
                                    >
                                        {Icon && <Icon size={20} />}
                                    </a>
                                );
                            })}
                        </div>
                    </motion.div>

                    <motion.div
                        className="contact-memoji"
                        initial={{ opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ delay: 0.3, duration: 0.6, type: "spring", stiffness: 120 }}
                    >
                        <img
                            src={memojiImg}
                            alt="Tanishq Memoji"
                            className="contact-memoji-img"
                            loading="lazy"
                            decoding="async"
                        />
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
