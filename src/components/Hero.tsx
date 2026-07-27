"use client";

import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { FormCard } from "@/components/FormCard";
import { Icon } from "@/components/icons";
import { HERO, PHONE, PHONE_HREF } from "@/lib/content";

function SupportingCopy({ className = "" }: { className?: string }) {
  return (
    <div className={`space-y-5 ${className}`}>
      <p className="max-w-xl text-base md:text-lg leading-relaxed text-white/80">
        {HERO.subhead}
      </p>
      <ul className="flex flex-wrap gap-2">
        {HERO.trustChips.map((chip) => (
          <li
            key={chip}
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/90 backdrop-blur-sm"
          >
            <Icon name="check" className="w-3.5 h-3.5 text-[var(--color-gold)]" strokeWidth={2.5} />
            {chip}
          </li>
        ))}
      </ul>
      <a
        href={PHONE_HREF}
        className="inline-flex items-center gap-2 text-white font-semibold hover:text-[var(--color-gold)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] rounded-md px-1"
        aria-label={`Call Insurance Masters at ${PHONE}`}
      >
        <Icon name="phone" className="w-5 h-5 text-[var(--color-gold)]" strokeWidth={0} fill="currentColor" />
        <span>
          <span className="text-white/60 font-normal text-sm mr-1.5">Prefer to talk?</span>
          {PHONE}
        </span>
      </a>
    </div>
  );
}

export function Hero() {
  return (
    <section
      id="hero"
      className="relative isolate overflow-hidden bg-[var(--color-navy)] pt-20 md:pt-28 pb-12 md:pb-20"
    >
      {/* Background imagery + navy scrim for legibility */}
      <div className="absolute inset-0 -z-10">
        <Image
          src="/images/hero-family.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-[0.18]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--color-navy)] via-[var(--color-navy)]/95 to-[var(--color-navy-deep)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--color-navy-deep)]/85 via-transparent to-transparent" />
        <div className="absolute inset-0 tex-grid opacity-40" />
      </div>

      <div className="mx-auto max-w-7xl px-5 md:px-8 flex flex-col lg:grid lg:grid-cols-12 gap-8 lg:gap-12 lg:items-center">
        {/* Headline */}
        <div className="lg:col-span-6 lg:order-1">
          <Reveal className="space-y-4 md:space-y-5">
            <p className="inline-flex items-center gap-2 rounded-full border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[var(--color-gold)]">
              <Icon name="shieldCheck" className="w-3.5 h-3.5" strokeWidth={2.2} />
              {HERO.eyebrow}
            </p>

            <h1 className="font-display font-bold text-white leading-[1.08] tracking-[-0.01em] text-[2.35rem] sm:text-5xl lg:text-[3.6rem]">
              Health insurance as low as{" "}
              <span className="text-[var(--color-gold)]">
                $0/month
                <sup className="text-[0.5em] top-[-0.7em]">*</sup>
              </span>
            </h1>

            <p className="text-sm text-white/60">{HERO.disclaimer}</p>

            {/* Desktop supporting copy sits with the headline */}
            <SupportingCopy className="hidden lg:block pt-1" />
          </Reveal>
        </div>

        {/* Form — above the fold on desktop AND mobile */}
        <div id="get-started" className="lg:col-span-6 lg:order-2 w-full scroll-mt-24">
          <Reveal delay={120}>
            <FormCard
              idPrefix="hero"
              eyebrow={HERO.formEyebrow}
              heading={HERO.formHeading}
              subheading={HERO.formSubtext}
            />
          </Reveal>
        </div>

        {/* Mobile supporting copy sits below the form so the form stays above the fold */}
        <div className="lg:hidden">
          <SupportingCopy />
        </div>
      </div>
    </section>
  );
}
