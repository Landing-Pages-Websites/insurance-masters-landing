# Insurance Masters — ACA Special Enrollment Landing Page

A single-goal, ads-traffic landing page for **Insurance Masters**, a licensed
insurance agency (SC · FL · GA). Built with Next.js (App Router) + Tailwind CSS v4.

**Offer:** Health insurance as low as **$0/month\*** for those who qualify
(*\*subject to income verification*) — enroll now through a **Special Enrollment
Period** with a real, licensed agent (never a call center), at no cost.

**Conversion goal:** completed lead form (primary) or tracked CTM phone call
(secondary). Leads who answer "Yes" to the qualifying-life-event question also
fire a `qualified_lead` event. Target CPL $30–$56.

## Stack
- Next.js 16 (App Router) + Tailwind v4 (`@theme` tokens)
- Fonts: Playfair Display (display) + Montserrat (body) via `next/font`
- Brand palette: navy `#073B6D` primary, gold `#BA802B` accent

## Getting started
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run start   # serve the production build
```

## Page sections (DOM order)
`#top` header → `#hero` (offer + lead form at `#get-started`, above the fold)
→ `#qualifying-events` → `#how-it-works` → `#why-us` → `#trust` → `#faq`
→ `#ready-to-start` final CTA → footer. A mobile sticky bar (tap-to-call +
"See if you qualify") is always one tap away.

## Content & config
`src/lib/content.ts` is the single source of truth for all copy, the phone
number, form options, and tracking IDs.

### Lead form
Six fields, wired to the `useMegaLeadForm` submission hook: `firstName`,
`lastName`, `email`, `phone`, `qualifyingLifeEvent` (Yes/No), and a required
`consent` checkbox. Validation is inline/per-field; the submit button is
`type="button"` → validate-first → `form.requestSubmit()`.

### Tracking
- **MEGA optimizer** (`optimizer.min.js`) + `MEGA_TAG_CONFIG` (siteKey / siteId / gtmId / pixelId)
- **GTM** `GTM-T3MHBWQR`
- **Meta Pixel** `1061822174829723` (init + PageView; `Lead` on submit)
- **CallTrackingMetrics** `572388.tctm.co/t.js` swaps the displayed phone to a
  tracking number routing to 803-761-0222 (never remove)

On a successful submit the form fires, in order: `MegaTag.trackEvent("form_submit")`
→ `dataLayer.push({ event: "form_submit" })` → `fbq("track", "Lead")`, plus
`qualified_lead` (MegaTag + dataLayer) when the life-event answer is "Yes".

## Deploy
Vercel project is Git-linked — deploy via `git push` (never the `vercel deploy
--prod` CLI fallback). The page is `noindex, nofollow` (ads LP).

## Compliance
Meta-sensitive health category. Copy leads with the offer and next step — no
condition, income-level, age-qualifier, or distress language in hooks. Every
`$0/month` reference shows the `*subject to income verification` disclaimer.
Insurance Masters is positioned as a licensed agency, not a call center.
