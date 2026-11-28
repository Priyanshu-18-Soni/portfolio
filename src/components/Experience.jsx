"use client";

import { BookOpen } from "lucide-react";
import { experience } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Training &amp; Courses
          </span>
          <h2 className="mt-2 text-3xl font-bold">Courses I&apos;ve completed</h2>
        </FadeUp>

        {/* Vertical timeline */}
        <div className="relative mt-10 ml-4 border-l border-border pl-8">
          {experience.map((exp, i) => (
            <FadeUp key={i} delay={i * 0.15}>
              <div className="relative mb-10 last:mb-0">
                {/* Timeline dot */}
                <div className="absolute -left-[41px] top-1 flex h-6 w-6 items-center justify-center rounded-full border border-border bg-card">
                  <BookOpen size={12} className="text-accent" />
                </div>

                {exp.period && (
                  <span className="mb-1 block font-mono text-xs text-muted">{exp.period}</span>
                )}
                <h3 className="text-lg font-semibold">{exp.role}</h3>
                <p className="text-sm text-accent">{exp.company}</p>

                <ul className="mt-3 space-y-1.5">
                  {exp.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-2 text-sm text-secondary">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent/60" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
