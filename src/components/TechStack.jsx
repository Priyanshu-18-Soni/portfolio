"use client";

import { techStack } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function TechStack() {
  const categories = Object.entries(techStack);

  return (
    <section id="tech" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Tech Stack
          </span>
          <h2 className="mt-2 text-3xl font-bold">Tools &amp; technologies</h2>
        </FadeUp>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {categories.map(([category, skills], i) => (
            <FadeUp key={category} delay={i * 0.1}>
              <div className="rounded-xl border border-border bg-card p-5">
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  {category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-background px-3 py-1
                                 text-xs font-medium text-secondary transition-colors
                                 hover:border-accent/50 hover:text-accent hover:bg-accent-dim"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
