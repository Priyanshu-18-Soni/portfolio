"use client";

import { useState, useEffect, useCallback } from "react";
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

export default function Home() {
  /* ── Theme ────────────────────────────────────────────── */
  const [theme, setTheme] = useState("dark");

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      return next;
    });
  }, []);

  /* ── Command Palette ──────────────────────────────────── */
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const handleKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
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
        onClose={() => setCmdOpen(false)}
        theme={theme}
        toggleTheme={toggleTheme}
      />
    </>
  );
}
