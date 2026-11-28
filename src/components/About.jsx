"use client";

import { GraduationCap, Languages } from "lucide-react";
import { about } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function About() {
  return (
    <section id="about" className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            About
          </span>
          <h2 className="mt-2 text-3xl font-bold">A bit about me</h2>
        </FadeUp>

        <FadeUp delay={0.1}>
          <p className="mt-6 text-base leading-relaxed text-secondary max-w-2xl">
            {about.intro}
          </p>
        </FadeUp>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {/* Education card */}
          <FadeUp delay={0.2}>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 text-accent">
                <GraduationCap size={18} />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest">
                  Education
                </h3>
              </div>
              <p className="mt-3 text-sm font-medium">{about.education.degree}</p>
              <p className="text-sm text-secondary">{about.education.institution}</p>
              <p className="text-sm text-muted">Graduating {about.education.graduatingYear}</p>
            </div>
          </FadeUp>

          {/* Languages card */}
          <FadeUp delay={0.3}>
            <div className="rounded-xl border border-border bg-card p-5">
              <div className="flex items-center gap-2 text-accent">
                <Languages size={18} />
                <h3 className="font-mono text-xs font-semibold uppercase tracking-widest">
                  Languages
                </h3>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {about.languages.map((lang) => (
                  <span
                    key={lang}
                    className="rounded-full bg-accent-dim px-3 py-1 text-xs font-medium text-accent"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
