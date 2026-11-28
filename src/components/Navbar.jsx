"use client";

import { useState } from "react";
import { Menu, X, Command } from "lucide-react";
import { navLinks } from "@/src/data/portfolio";
import ThemeToggle from "./ThemeToggle";

export default function Navbar({ theme, toggleTheme, onOpenCmd }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo / Name */}
        <a
          href="#hero"
          className="font-mono text-lg font-bold tracking-tight text-foreground
                     hover:text-accent transition-colors"
        >
          PS<span className="text-accent">.</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-secondary transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}

          {/* Cmd-K hint */}
          <button
            onClick={onOpenCmd}
            className="flex items-center gap-1.5 rounded-lg border border-border bg-card
                       px-2.5 py-1.5 text-xs text-muted transition-colors hover:border-accent/50
                       hover:text-accent"
          >
            <Command size={12} />
            <span>K</span>
          </button>

          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-3 md:hidden">
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
            className="text-secondary hover:text-accent transition-colors"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-border px-4 pb-4 md:hidden glass">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 text-sm text-secondary transition-colors hover:text-accent"
            >
              {link.label}
            </a>
          ))}
          <button
            onClick={() => { onOpenCmd(); setMobileOpen(false); }}
            className="mt-1 flex items-center gap-1.5 text-xs text-muted hover:text-accent transition-colors"
          >
            <Command size={12} /> Open Command Palette
          </button>
        </div>
      )}
    </nav>
  );
}
