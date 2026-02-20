import { useState, useEffect } from "react";
import { Sun, Moon, Menu } from "lucide-react";
import { navLinks } from "../data/portfolio";
import "./Navbar.css";

export default function Navbar({ theme, toggleTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("hero");

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Intersection observer for active section
    useEffect(() => {
        const sections = navLinks.map((l) => l.href.replace("#", ""));
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setActiveSection(entry.target.id);
                    }
                });
            },
            { rootMargin: "-40% 0px -55% 0px" }
        );
        sections.forEach((id) => {
            const el = document.getElementById(id);
            if (el) observer.observe(el);
        });
        return () => observer.disconnect();
    }, []);

    const scrollTo = (href) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <>
            <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
                <div className="navbar-inner">
                    <a className="navbar-logo" onClick={() => scrollTo("#hero")}>
                        TanishqShelar.
                    </a>

                    <ul className="navbar-links">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <button
                                    className={`navbar-link${activeSection === link.href.replace("#", "") ? " active" : ""}`}
                                    onClick={() => scrollTo(link.href)}
                                >
                                    {link.label}
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <button
                            className="theme-toggle desktop-only"
                            onClick={toggleTheme}
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                        </button>

                        <button
                            className={`hamburger${mobileOpen ? " open" : ""}`}
                            onClick={() => setMobileOpen(!mobileOpen)}
                            aria-label="Toggle menu"
                        >
                            <span className="hamburger-line" />
                            <span className="hamburger-line" />
                            <span className="hamburger-line" />
                        </button>
                    </div>
                </div>
            </nav>

            <div className={`mobile-menu${mobileOpen ? " open" : ""}`}>
                <ul className="mobile-menu-links">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <button
                                className="mobile-menu-link"
                                onClick={() => scrollTo(link.href)}
                            >
                                {link.label}
                            </button>
                        </li>
                    ))}
                </ul>
                <button className="mobile-theme-toggle" onClick={toggleTheme}>
                    {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
                    {theme === "dark" ? "Light Mode" : "Dark Mode"}
                </button>
            </div>
        </>
    );
}
