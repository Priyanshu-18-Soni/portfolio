"use client";

import { useState, useEffect, useCallback, useSyncExternalStore } from "react";
import Navbar from "@/src/components/Navbar";
import Hero from "@/src/components/Hero";
import Projects from "@/src/components/Projects";
import About from "@/src/components/About";
import Experience from "@/src/components/Experience";
import TechStack from "@/src/components/TechStack";
import Leadership from "@/src/components/Leadership";
import Contact from "@/src/components/Contact";
import CommandPalette from "@/src/components/CommandPalette";
import Footer from "@/src/components/Footer";

const THEME_EVENT = "portfolio-theme-change";

function subscribeTheme(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(THEME_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(THEME_EVENT, callback);
  };
}

function getThemeSnapshot() {
  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") return saved;
  } catch {
    // ignore storage errors
  }
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function getServerThemeSnapshot() {
  return "dark";
}

export default function Home() {
  /* ── Theme ────────────────────────────────────────────── */
  const theme = useSyncExternalStore(
    subscribeTheme,
    getThemeSnapshot,
    getServerThemeSnapshot
  );

  const toggleTheme = useCallback(() => {
    const next = getThemeSnapshot() === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  /* ── Command Palette ──────────────────────────────────── */
  const [cmdOpen, setCmdOpen] = useState(false);
  const closeCmd = useCallback(() => setCmdOpen(false), []);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        onOpenCmd={() => setCmdOpen(true)}
      />

      <main className="flex-1">
        <Hero />
        <Projects />
        <About />
        <Experience />
        <TechStack />
        <Leadership />
        <Contact />
      </main>

      <Footer />

      <CommandPalette
        open={cmdOpen}
        onClose={closeCmd}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </>
  );
}
