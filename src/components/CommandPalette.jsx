"use client";

import { useEffect } from "react";
import { Command } from "cmdk";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  ArrowDown,
  ExternalLink,
  Download,
  Sun,
  Moon,
  X,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal, projects } from "@/src/data/portfolio";

export default function CommandPalette({ open, onClose, theme, toggleTheme }) {
  // Lock body scroll and close on Escape when open
  useEffect(() => {
    if (!open) return;

    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  const scrollTo = (id) => {
    onClose();
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const openUrl = (url) => {
    onClose();
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[200] flex items-start justify-center pt-[20vh] px-4"
          style={{ background: "var(--overlay)" }}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-xl border border-border bg-card shadow-2xl"
          >
            <Command
              className="flex flex-col"
              label="Command Palette"
            >
              {/* Search input */}
              <div className="flex items-center gap-3 border-b border-border px-4 py-3">
                <Search size={16} className="text-muted" />
                <Command.Input
                  placeholder="Type a command or search…"
                  className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted outline-none"
                  autoFocus
                />
                <button
                  onClick={onClose}
                  aria-label="Close command palette"
                  className="text-muted hover:text-foreground transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <Command.List className="max-h-72 overflow-y-auto p-2">
                <Command.Empty className="px-4 py-6 text-center text-sm text-muted">
                  No results found.
                </Command.Empty>

                {/* Navigation */}
                <Command.Group
                  heading={<span className="px-2 font-mono text-[10px] uppercase tracking-widest text-muted">Navigation</span>}
                >
                  {[
                    { label: "Go to Hero", id: "hero", icon: ArrowDown },
                    { label: "Go to Projects", id: "projects", icon: ArrowDown },
                    { label: "Go to About", id: "about", icon: ArrowDown },
                    { label: "Go to Training & Courses", id: "experience", icon: ArrowDown },
                    { label: "Go to Tech Stack", id: "tech", icon: ArrowDown },
                    { label: "Go to Leadership", id: "leadership", icon: ArrowDown },
                    { label: "Go to Contact", id: "contact", icon: ArrowDown },
                  ].map(({ label, id, icon: Icon }) => (
                    <Command.Item
                      key={id}
                      value={label}
                      onSelect={() => scrollTo(id)}
                      className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                                 text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                    >
                      <Icon size={14} /> {label}
                    </Command.Item>
                  ))}
                </Command.Group>

                {/* Projects */}
                <Command.Group
                  heading={<span className="px-2 font-mono text-[10px] uppercase tracking-widest text-muted">Projects</span>}
                >
                  {projects
                    .filter((p) => p.liveUrl)
                    .map((p) => (
                      <Command.Item
                        key={p.id}
                        value={`Open ${p.title}`}
                        onSelect={() => openUrl(p.liveUrl)}
                        className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                                   text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                      >
                        <ExternalLink size={14} /> Open {p.title}
                      </Command.Item>
                    ))}
                </Command.Group>

                {/* Actions */}
                <Command.Group
                  heading={<span className="px-2 font-mono text-[10px] uppercase tracking-widest text-muted">Actions</span>}
                >
                  <Command.Item
                    value="Download Resume"
                    onSelect={() => openUrl(personal.resumeUrl)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                               text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                  >
                    <Download size={14} /> Download Resume
                  </Command.Item>
                  <Command.Item
                    value="Open GitHub"
                    onSelect={() => openUrl(personal.github)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                               text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                  >
                    <GithubIcon size={14} /> Open GitHub
                  </Command.Item>
                  <Command.Item
                    value="Open LinkedIn"
                    onSelect={() => openUrl(personal.linkedin)}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                               text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                  >
                    <LinkedinIcon size={14} /> Open LinkedIn
                  </Command.Item>
                  <Command.Item
                    value="Toggle Theme"
                    onSelect={() => { toggleTheme(); onClose(); }}
                    className="flex cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-sm
                               text-secondary data-[selected=true]:bg-accent-dim data-[selected=true]:text-accent"
                  >
                    {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                    Toggle Theme ({theme === "dark" ? "Light" : "Dark"})
                  </Command.Item>
                </Command.Group>
              </Command.List>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
