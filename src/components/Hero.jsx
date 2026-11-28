"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Download } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

/**
 * TypingEffect — cycles through strings with a typing/deleting animation.
 */
function TypingEffect({ strings, typingSpeed = 100, deletingSpeed = 60, pauseMs = 1500 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = strings[index];
    let timeout;

    if (!deleting && text === current) {
      timeout = setTimeout(() => setDeleting(true), pauseMs);
    } else if (deleting && text === "") {
      timeout = setTimeout(() => {
        setDeleting(false);
        setIndex((prev) => (prev + 1) % strings.length);
      }, 200);
    } else {
      timeout = setTimeout(
        () => {
          setText(
            deleting
              ? current.slice(0, text.length - 1)
              : current.slice(0, text.length + 1)
          );
        },
        deleting ? deletingSpeed : typingSpeed
      );
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, index, strings, typingSpeed, deletingSpeed, pauseMs]);

  return (
    <span className="font-mono text-accent">
      {text}
      <span className="animate-blink ml-0.5">|</span>
    </span>
  );
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center px-4 pt-20"
    >
      {/* Subtle radial glow behind hero */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 50% 40%, var(--accent-dim) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-3xl text-center">
        <FadeUp>
          <p className="mb-3 font-mono text-sm tracking-widest text-accent uppercase">
            Hello, I&apos;m
          </p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            {personal.name}
          </h1>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p className="mt-4 text-lg text-secondary sm:text-xl">
            {personal.headline}
          </p>
        </FadeUp>

        <FadeUp delay={0.3}>
          <p className="mt-3 text-base text-muted max-w-xl mx-auto">
            {personal.tagline}
          </p>
        </FadeUp>

        <FadeUp delay={0.4}>
          <div className="mt-4 flex justify-center text-lg">
            <TypingEffect strings={personal.typingStrings} />
          </div>
        </FadeUp>

        <FadeUp delay={0.5}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            {/* View Projects */}
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5
                         text-sm font-medium text-black transition-all hover:shadow-[0_0_20px_var(--accent-glow)]"
            >
              View Projects <ArrowDown size={14} />
            </a>

            {/* Download Resume */}
            <a
              href={personal.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border
                         px-5 py-2.5 text-sm font-medium text-foreground transition-colors
                         hover:border-accent/50 hover:text-accent"
            >
              Download Resume <Download size={14} />
            </a>
          </div>
        </FadeUp>

        <FadeUp delay={0.6}>
          <div className="mt-6 flex justify-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border
                         text-secondary transition-colors hover:text-accent hover:border-accent/50"
            >
              <GithubIcon size={18} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-border
                         text-secondary transition-colors hover:text-accent hover:border-accent/50"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
