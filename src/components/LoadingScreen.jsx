import { useState, useEffect } from "react";
import "./LoadingScreen.css";

export default function LoadingScreen({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const duration = 2800; // total loading time in ms
    const interval = 20;
    const step = 100 / (duration / interval);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + step;
        if (next >= 100) {
          clearInterval(timer);
          return 100;
        }
        return next;
      });
    }, interval);

    return () => clearInterval(timer);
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
