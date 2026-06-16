import { useState, useEffect, useCallback } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import LoadingScreen from "./components/LoadingScreen";
import { usePortfolioData } from "./hooks/usePortfolioData";

export default function App() {
  const [loadingScreenDone, setLoadingScreenDone] = useState(false);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("portfolio-theme");
      if (saved) return saved;
    }
    return "light";
  });

  const { personalInfo, skills, projects, socialLinks, loading: dataLoading, error } = usePortfolioData();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () =>
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  const handleLoadingFinish = useCallback(() => setLoadingScreenDone(true), []);

  // Show loading screen until both the UI animation AND data are ready
  if (!loadingScreenDone || dataLoading) {
    return <LoadingScreen onFinish={handleLoadingFinish} />;
  }

  if (error) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", height: "100vh", gap: "1rem", fontFamily: "sans-serif" }}>
        <p style={{ fontSize: "1.2rem", color: "var(--text-secondary, #666)" }}>
          ⚠️ Could not load portfolio data. Check your Supabase configuration.
        </p>
        <pre style={{ fontSize: "0.8rem", color: "#999" }}>{error.message}</pre>
      </div>
    );
  }

  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero personalInfo={personalInfo} />
        <About personalInfo={personalInfo} skills={skills} />
        <Projects projects={projects} />
        <Contact socialLinks={socialLinks} />
      </main>
      <Footer />
    </>
  );
}
