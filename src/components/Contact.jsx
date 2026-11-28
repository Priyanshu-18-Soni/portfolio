"use client";

import { useState } from "react";
import { Copy, Check, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy email:", err);
    }
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Contact
          </span>
          <h2 className="mt-2 text-3xl font-bold">Get in touch</h2>
        </FadeUp>

        {/* TODO: replace with a Formspree form later */}
        <FadeUp delay={0.1}>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {/* Copy email */}
            <button
              type="button"
              onClick={copyEmail}
              className="group flex items-center gap-3 rounded-xl border border-border
                         bg-card p-4 text-left transition-colors hover:border-accent/50"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent-dim">
                {copied ? (
                  <Check size={16} className="text-accent" />
                ) : (
                  <Copy size={16} className="text-accent" />
                )}
              </div>
              <div>
                <p className="text-sm font-medium">
                  {copied ? "Copied!" : "Copy Email"}
                </p>
                <p className="text-xs text-muted">{personal.email}</p>
              </div>
            </button>

            {/* Send an Email (mailto) */}
            <a
              href={`mailto:${personal.email}`}
              className="flex items-center justify-center gap-2 rounded-xl bg-accent p-4
                         text-sm font-medium text-black transition-all
                         hover:shadow-[0_0_20px_var(--accent-glow)]"
            >
              <Mail size={16} /> Send an Email
            </a>

            {/* Social links */}
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-border
                         bg-card py-3.5 text-sm text-secondary transition-colors hover:border-accent/50
                         hover:text-accent"
            >
              <GithubIcon size={16} /> GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 rounded-xl border border-border
                         bg-card py-3.5 text-sm text-secondary transition-colors hover:border-accent/50
                         hover:text-accent"
            >
              <LinkedinIcon size={16} /> LinkedIn
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
