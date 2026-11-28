"use client";

import { Moon, Sun } from "lucide-react";

/**
 * ThemeToggle — switches data-theme on <html> and stores preference in state.
 * We lift `theme` and `toggleTheme` into the page so other components
 * (e.g. CommandPalette) can also trigger a toggle.
 */
export default function ThemeToggle({ theme, toggleTheme }) {
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle theme"
      className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-border
                 bg-card text-secondary transition-colors hover:text-accent hover:border-accent/50"
    >
      {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
