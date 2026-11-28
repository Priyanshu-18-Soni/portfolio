"use client";

import { Users } from "lucide-react";
import { leadership } from "@/src/data/portfolio";
import FadeUp from "./FadeUp";

export default function Leadership() {
  return (
    <section className="py-24 px-4">
      <div className="mx-auto max-w-4xl">
        <FadeUp>
          <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
            Leadership
          </h2>
          <p className="mt-2 text-3xl font-bold">Beyond code</p>
        </FadeUp>

        <FadeUp delay={0.1}>
          <div className="mt-8 rounded-xl border border-border bg-card p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-dim">
                <Users size={18} className="text-accent" />
              </div>
              <h3 className="text-lg font-semibold">{leadership.title}</h3>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {leadership.description}
            </p>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
