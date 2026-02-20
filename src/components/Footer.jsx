import { ArrowUp } from "lucide-react";
import "./Footer.css";

export default function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    return (
        <footer className="footer">
            <div className="footer-inner">
                <p className="footer-text">
                    © {new Date().getFullYear()} Tanishq Shelar
                </p>
                <button className="footer-back-top" onClick={scrollToTop}>
                    Back to top
                    <ArrowUp size={14} />
                </button>
            </div>
        </footer>
    );
}
