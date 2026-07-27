"use client";

import { useEffect, useState } from "react";
import { CTA, PHONE, PHONE_HREF } from "@/lib/content";
import { Icon } from "@/components/icons";

// Mobile sticky action bar — tap-to-call + get-started, always one tap away.
export function FloatingCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      aria-hidden={!show}
      className={`sm:hidden fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 gap-2 border-t border-[var(--color-border)] bg-white/95 backdrop-blur-md px-3 py-2.5 transition-all duration-300 [box-shadow:0_-6px_24px_-12px_rgba(5,42,80,0.35)] ${
        show ? "translate-y-0 opacity-100" : "translate-y-full opacity-0 pointer-events-none"
      }`}
      style={{ paddingBottom: "max(0.625rem, env(safe-area-inset-bottom))" }}
    >
      <a
        href={PHONE_HREF}
        className="inline-flex items-center justify-center gap-2 border-[1.5px] border-[var(--color-gold)] text-[var(--color-gold)] rounded-lg px-4 py-3 font-semibold text-sm"
        aria-label={`Call Insurance Masters at ${PHONE}`}
        tabIndex={show ? undefined : -1}
      >
        <Icon name="phone" className="w-4 h-4" strokeWidth={0} fill="currentColor" />
        Call
      </a>
      <a
        href={CTA.formAnchor}
        className="inline-flex items-center justify-center gap-2 bg-[var(--color-primary)] text-white rounded-lg px-4 py-3 font-semibold text-sm shadow-cta"
        tabIndex={show ? undefined : -1}
      >
        {CTA.primary}
        <Icon name="arrow" className="w-4 h-4" strokeWidth={2.4} />
      </a>
    </div>
  );
}
