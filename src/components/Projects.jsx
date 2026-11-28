"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import { GithubIcon } from "./Icons";
import { projects } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

/* ── Case-study modal ────────────────────────────────────── */
function CaseStudyModal({ project, onClose }) {
  const cs = project.caseStudy;

  // Close on Escape key
  const handleKey = useCallback(
    (e) => { if (e.key === "Escape") onClose(); },
    [onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [handleKey]);

  const sections = [
    ["Problem", cs.problem],
    ["Solution", cs.solution],
    ["Architecture", cs.architecture],
    ["Challenges", cs.challenges],
    ...(cs.myRole ? [["My Role", cs.myRole]] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      style={{ background: "var(--overlay)" }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-study-title"
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.96 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border
                   border-border bg-card p-6 shadow-2xl sm:p-8"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-muted hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <h2 id="case-study-title" className="font-mono text-2xl font-bold pr-8">
          {project.title}
        </h2>
        <p className="mt-1 text-sm text-secondary">{project.shortDesc}</p>

        <div className="mt-6 space-y-5">
          {sections.map(([heading, text]) => (
            <div key={heading}>
              <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {heading}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-secondary">{text}</p>
            </div>
          ))}

          <div>
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              Tech Stack
            </h3>
            <div className="mt-2 flex flex-wrap gap-2">
              {cs.techStack.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-accent-dim px-3 py-1 text-xs font-medium text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Links */}
        <div className="mt-6 flex gap-3">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-xs
                         font-medium text-black transition hover:shadow-[0_0_16px_var(--accent-glow)]"
            >
              <ExternalLink size={13} /> Live Demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2
                         text-xs font-medium text-foreground transition-colors hover:border-accent/50
                         hover:text-accent"
            >
              <GithubIcon size={13} /> GitHub
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ── Project card ────────────────────────────────────────── */
function ProjectCard({ project, onClick }) {
  const hasCaseStudy = Boolean(project.caseStudy);

  return (
    <div
      {...(hasCaseStudy
        ? {
            onClick,
            role: "button",
            tabIndex: 0,
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            },
          }
        : {})}
      className={`group relative flex h-full flex-col justify-between rounded-xl border border-border
        bg-card p-5 transition-all duration-300
        ${
          hasCaseStudy
            ? "cursor-pointer hover:border-accent/40 hover:bg-card-hover hover:shadow-[0_0_30px_var(--accent-dim)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            : ""
        }`}
    >
      {/* Live badge */}
      {project.isLive && (
        <div className="absolute right-4 top-4 flex items-center gap-1.5 rounded-full bg-accent-dim px-2.5 py-0.5">
          <span className="h-2 w-2 rounded-full bg-accent animate-pulse-dot" />
          <span className="text-[10px] font-semibold uppercase tracking-wider text-accent">
            Live
          </span>
        </div>
      )}

      <div>
        <h3 className="pr-16 font-mono text-lg font-bold">{project.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-secondary">{project.shortDesc}</p>
      </div>

      <div>
        {/* Tech tags */}
        {project.techStack.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((t) => (
              <span
                key={t}
                className="rounded-full bg-accent-dim px-2.5 py-0.5 text-[11px] font-medium text-accent"
              >
                {t}
              </span>
            ))}
          </div>
        )}

        {/* Card buttons */}
        {(project.liveUrl || project.githubUrl) && (
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5
                           text-xs text-secondary transition-colors hover:text-accent hover:border-accent/50"
              >
                <ExternalLink size={12} /> Demo
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 rounded-md border border-border px-3 py-1.5
                           text-xs text-secondary transition-colors hover:text-accent hover:border-accent/50"
              >
                <GithubIcon size={12} /> Code
              </a>
            )}
            {hasCaseStudy && (
              <span className="ml-auto font-mono text-[11px] text-muted group-hover:text-accent transition-colors">
                Case study →
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── Projects section — bento grid ───────────────────────── */
export default function Projects() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-24 px-4">
      <div className="mx-auto max-w-6xl">
        <FadeUp>
          <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Projects
          </span>
          <h2 className="mt-2 text-3xl font-bold">What I&apos;ve built</h2>
        </FadeUp>

        {/* Bento grid: 12-col layout with auto rows */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-12 gap-4">
          {projects.map((project, i) => (
            <FadeUp
              key={project.id}
              delay={i * 0.1}
              className={`${project.colSpan || "md:col-span-6"} h-full`}
            >
              <ProjectCard
                project={project}
                onClick={project.caseStudy ? () => setActiveProject(project) : undefined}
              />
            </FadeUp>
          ))}
        </div>
      </div>

      {/* Case-study modal */}
      <AnimatePresence>
        {activeProject?.caseStudy && (
          <CaseStudyModal
            project={activeProject}
            onClose={() => setActiveProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
