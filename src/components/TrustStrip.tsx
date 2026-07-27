"use client";

import { Reveal } from "@/components/Reveal";
import { DualCTA } from "@/components/DualCTA";
import { Icon } from "@/components/icons";
import { TRUST } from "@/lib/content";

export function TrustStrip() {
  return (
    <section id="trust" className="relative py-16 md:py-20 bg-[var(--color-surface)]">
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal>
          <div className="rounded-3xl border border-[var(--color-border)] bg-white p-8 md:p-12 shadow-card text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-gold)]/12 text-[var(--color-gold)]">
              <Icon name="users" className="h-6 w-6" strokeWidth={2} />
            </div>
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-[1.7rem] md:text-[2.1rem] leading-[1.18] text-[var(--color-text)]">
              {TRUST.headline}
            </h2>

            <ul className="mx-auto mt-8 flex max-w-3xl flex-col items-stretch gap-3 sm:flex-row sm:justify-center">
              {TRUST.points.map((point) => (
                <li
                  key={point.label}
                  className="flex flex-1 items-center justify-center gap-2.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-3.5"
                >
                  <Icon name={point.icon} className="h-5 w-5 shrink-0 text-[var(--color-primary)]" strokeWidth={2} />
                  <span className="text-sm font-semibold text-[var(--color-text)]">{point.label}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <DualCTA align="center" />
        </Reveal>
      </div>
    </section>
  );
}
