"use client";

import { Reveal } from "@/components/Reveal";
import { DualCTA } from "@/components/DualCTA";
import { Icon } from "@/components/icons";
import { QUALIFYING } from "@/lib/content";

export function QualifyingEvents() {
  return (
    <section id="qualifying-events" className="relative py-20 md:py-28 bg-[var(--color-surface)]">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{QUALIFYING.eyebrow}</p>
          <h2 className="mt-3 font-display text-[2rem] md:text-4xl lg:text-[2.75rem] leading-[1.12] text-[var(--color-text)]">
            {QUALIFYING.h2}
          </h2>
          <p className="mt-5 text-lg text-[var(--color-muted)] leading-relaxed">
            {QUALIFYING.intro}
          </p>
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {QUALIFYING.events.map((event, i) => (
            <Reveal key={event.label} delay={i * 70}>
              <article className="group flex h-full items-center gap-4 rounded-2xl bg-white border border-[var(--color-border)] p-5 shadow-card transition-all duration-200 hover:border-[var(--color-gold)] hover:shadow-card-lg">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)]/[0.07] text-[var(--color-primary)] transition-colors group-hover:bg-[var(--color-gold)] group-hover:text-white">
                  <Icon name={event.icon} className="h-6 w-6" />
                </span>
                <p className="font-display text-lg font-semibold leading-snug text-[var(--color-text)]">
                  {event.label}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-10 text-center font-display text-xl md:text-2xl font-semibold text-[var(--color-primary)]">
            {QUALIFYING.close}
          </p>
          <DualCTA align="center" />
        </Reveal>
      </div>
    </section>
  );
}
