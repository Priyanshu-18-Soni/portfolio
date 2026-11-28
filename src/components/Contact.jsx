"use client";

import { useState } from "react";
import { Copy, Check, Send } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./Icons";
import { personal } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Contact
          </h2>
          <p className="mt-2 text-3xl font-bold">Get in touch</p>
        </FadeUp>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          {/* Left — quick links */}
          <FadeUp delay={0.1}>
            <div className="space-y-5">
              {/* Copy email */}
              <button
                onClick={copyEmail}
                className="group flex w-full items-center gap-3 rounded-xl border border-border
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

              {/* Social links */}
              <div className="flex gap-3">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border
                             bg-card py-3 text-sm text-secondary transition-colors hover:border-accent/50
                             hover:text-accent"
                >
                  <GithubIcon size={16} /> GitHub
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border
                             bg-card py-3 text-sm text-secondary transition-colors hover:border-accent/50
                             hover:text-accent"
                >
                  <LinkedinIcon size={16} /> LinkedIn
                </a>
              </div>
            </div>
          </FadeUp>

          {/* Right — contact form (UI only) */}
          <FadeUp delay={0.2}>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="space-y-4 rounded-xl border border-border bg-card p-5"
            >
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider">
                  Name
                </label>
                <input
                  type="text"
                  placeholder="Your name"
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2
                             text-sm text-foreground placeholder:text-muted outline-none
                             focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider">
                  Email
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2
                             text-sm text-foreground placeholder:text-muted outline-none
                             focus:border-accent/50 transition-colors"
                />
              </div>
              <div>
                <label className="font-mono text-xs text-muted uppercase tracking-wider">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Your message..."
                  className="mt-1 w-full rounded-lg border border-border bg-background px-3 py-2
                             text-sm text-foreground placeholder:text-muted outline-none resize-none
                             focus:border-accent/50 transition-colors"
                />
              </div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-accent
                           py-2.5 text-sm font-medium text-black transition-all
                           hover:shadow-[0_0_20px_var(--accent-glow)]"
              >
                <Send size={14} /> Send Message
              </button>
            </form>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
