import Image from "next/image";
import { BRAND, CURRENT_YEAR, PHONE, PHONE_HREF } from "@/lib/content";
import { Icon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="bg-[var(--color-navy-deep)] text-white/70">
      <div className="mx-auto max-w-7xl px-5 md:px-8 py-12">
        <div className="grid gap-8 md:grid-cols-2 md:items-start">
          <div>
            <Image
              src="/images/crest.png"
              alt=""
              width={320}
              height={69}
              className="h-3.5 w-auto object-contain"
            />
            <p className="mt-2 font-display text-2xl font-bold text-white">{BRAND.company}</p>
            <p className="mt-2 font-display text-lg text-[var(--color-gold)]">{BRAND.tagline}</p>
          </div>

          <address className="not-italic md:text-right text-sm leading-relaxed space-y-1.5">
            <p className="font-semibold text-white">Licensed in {BRAND.statesLong}</p>
            <p>
              <a
                href={PHONE_HREF}
                className="inline-flex items-center gap-2 hover:text-white transition-colors md:justify-end"
                aria-label={`Call Insurance Masters at ${PHONE}`}
              >
                <Icon name="phone" className="h-4 w-4 text-[var(--color-gold)]" strokeWidth={0} fill="currentColor" />
                {PHONE}
              </a>
            </p>
            <p>
              <a href={BRAND.emailHref} className="hover:text-white transition-colors">
                {BRAND.email}
              </a>
            </p>
          </address>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed">
          <p className="max-w-3xl">{BRAND.compliance}</p>
          <p className="mt-3">
            © {CURRENT_YEAR} {BRAND.company}. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
