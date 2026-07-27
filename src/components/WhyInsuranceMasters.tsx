"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { DualCTA } from "@/components/DualCTA";
import { Icon } from "@/components/icons";
import { WHY } from "@/lib/content";

export function WhyInsuranceMasters() {
  return (
    <section
      id="why-us"
      className="relative isolate overflow-hidden bg-[var(--color-navy)] py-20 md:py-28 text-white"
    >
      <div className="absolute inset-0 -z-10 tex-grid opacity-40" />
      <div className="absolute -top-40 -right-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-[var(--color-gold)]/15 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <Reveal className="lg:col-span-5">
            <p className="eyebrow text-[var(--color-gold)]">{WHY.eyebrow}</p>
            <h2 className="mt-3 font-display text-[2rem] md:text-4xl lg:text-[2.7rem] leading-[1.12] text-white">
              {WHY.h2}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">{WHY.intro}</p>

            <div className="relative mt-8 aspect-[16/10] overflow-hidden rounded-2xl shadow-card-lg ring-1 ring-white/10">
              <Image
                src="/images/couple-enroll.jpg"
                alt="A couple reviewing their coverage options together on a laptop at home"
                fill
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-navy-deep)]/60 via-transparent to-transparent" />
            </div>
          </Reveal>

          <div className="lg:col-span-7 grid gap-4 sm:grid-cols-2">
            {WHY.benefits.map((benefit, i) => (
              <Reveal key={benefit.title} delay={i * 80}>
                <article className="h-full rounded-2xl border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-colors hover:border-[var(--color-gold)]/50 hover:bg-white/[0.07]">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-gold)]/15 text-[var(--color-gold)]">
                    <Icon name={benefit.icon} className="h-6 w-6" strokeWidth={2} />
                  </div>
                  <h3 className="mt-4 font-display text-xl leading-snug text-white">{benefit.title}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-white/70">{benefit.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal delay={140}>
          <DualCTA align="center" onDark />
        </Reveal>
      </div>
    </section>
  );
}
