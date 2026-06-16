import { useState, useEffect, useRef } from "react";
import pfp from "../assets/portfolio-pfp.webp";
import aboutImg from "../assets/Tanishq-shelar.webp";
import "./LoadingScreen.css";

// Only preload above-the-fold assets: pfp (Hero) + photo (About) + logo
// The Contact memoji is below the fold and loads lazily
const MEDIA_SOURCES = [pfp, aboutImg, "/assets/ts-logo.png"];
const MIN_DISPLAY_MS = 800;

function preloadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = resolve;
    img.onerror = resolve; // don't block on failure
    img.src = src;
  });
}

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const startTime = useRef(Date.now());

  useEffect(() => {
    let loaded = 0;
    const total = MEDIA_SOURCES.length;

    const promises = MEDIA_SOURCES.map((src) =>
      preloadImage(src).then(() => {
        loaded += 1;
        setProgress(Math.round((loaded / total) * 100));
      })
    );

    Promise.all(promises).then(() => {
      const elapsed = Date.now() - startTime.current;
      const remaining = Math.max(0, MIN_DISPLAY_MS - elapsed);
      setTimeout(() => setProgress(100), remaining);
    });
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      const timeout = setTimeout(() => setFadeOut(true), 300);
      return () => clearTimeout(timeout);
    }
  }, [progress]);

  useEffect(() => {
    if (fadeOut) {
      const timeout = setTimeout(() => onFinish(), 600);
      return () => clearTimeout(timeout);
    }
  }, [fadeOut, onFinish]);

  return (
    <div className={`loading-screen${fadeOut ? " fade-out" : ""}`}>
      <div className="loading-content">
        <img
          src="/assets/ts-logo.png"
          alt="Logo"
          className="loading-logo"
        />
        <div className="loading-bar-track">
          <div
            className="loading-bar-fill"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
