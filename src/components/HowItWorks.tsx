"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { DualCTA } from "@/components/DualCTA";
import { Icon } from "@/components/icons";
import { HOW_IT_WORKS } from "@/lib/content";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 md:py-28 bg-white">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">{HOW_IT_WORKS.eyebrow}</p>
          <h2 className="mt-3 font-display text-[2rem] md:text-4xl lg:text-[2.75rem] leading-[1.12] text-[var(--color-text)]">
            {HOW_IT_WORKS.h2}
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Image */}
          <Reveal className="lg:col-span-5">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-card-lg ring-1 ring-[var(--color-border)]">
              <Image
                src="/images/agent-guidance.jpg"
                alt="A licensed Insurance Masters agent reviewing plan options with a client"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-deep)]/70 via-transparent to-transparent" />
              <p className="absolute bottom-4 left-5 right-5 font-display text-lg font-semibold text-white">
                Real, licensed agents — personal guidance, not a call center.
              </p>
            </div>
          </Reveal>

          {/* Steps */}
          <div className="lg:col-span-7">
            <ol className="space-y-5">
              {HOW_IT_WORKS.steps.map((step, i) => (
                <Reveal key={step.title} delay={i * 90}>
                  <li className="group flex gap-5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 transition-all duration-200 hover:border-[var(--color-primary)] hover:bg-white hover:shadow-card">
                    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white shadow-cta">
                      <Icon name={step.icon} className="h-6 w-6" strokeWidth={2} />
                      <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-gold)] text-[11px] font-bold text-white">
                        {i + 1}
                      </span>
                    </div>
                    <div>
                      <p className="eyebrow text-[var(--color-gold)]">{step.step}</p>
                      <h3 className="mt-1 font-display text-xl text-[var(--color-text)]">{step.title}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-[var(--color-muted)]">
                        {step.body}
                      </p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>

        <Reveal delay={120}>
          <DualCTA align="center" />
        </Reveal>
      </div>
    </section>
  );
}
