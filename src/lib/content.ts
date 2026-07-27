// Site-wide content + config for Insurance Masters — ACA Special Enrollment LP.
// Single source of truth for copy, phone, form options, and tracking IDs.
// Meta-sensitive category: lead with the offer + next step. No condition,
// income-level, age-qualifier, or distress language in hooks.

export const PHONE = "(803) 761-0222";
export const PHONE_HREF = "tel:8037610222";

// Every "$0/month" reference must carry this disclaimer.
export const INCOME_DISCLAIMER = "*Subject to income verification.";

export const CTA = {
  primary: "See if you qualify",
  secondary: "Call (803) 761-0222",
  // All "See if you qualify" CTAs scroll to the hero lead form.
  formAnchor: "#get-started",
};

export const BRAND = {
  company: "Insurance Masters",
  tagline: "Insurance made simple.",
  states: "SC · FL · GA",
  statesLong: "South Carolina, Florida, and Georgia",
  email: "support@insurancemasters.biz",
  emailHref: "mailto:support@insurancemasters.biz",
  compliance:
    "Insurance Masters is a licensed insurance agency. Plan availability and savings are subject to eligibility and income verification.",
};

export const CURRENT_YEAR = new Date().getFullYear();

// ─── Hero ───
export const HERO = {
  eyebrow: "Licensed insurance agency · SC · FL · GA",
  h1: "Health insurance as low as $0/month*",
  subhead:
    "If you've had a recent life change, you may be able to enroll in an Affordable Care Act plan right now through a Special Enrollment Period — no need to wait until November. A licensed agent (not a call center) will walk you through your options, free.",
  disclaimer: INCOME_DISCLAIMER,
  formEyebrow: "No cost · No obligation",
  formHeading: "See if you qualify in 60 seconds",
  formSubtext: "No cost. No obligation.",
  trustChips: [
    "Licensed in SC, FL & GA",
    "A real agency, not a call center",
    "No cost to you",
  ],
};

// ─── Qualifying life events (Problem/framing — offer-led, neutral) ───
// This is the ONLY place age-neutral event language is allowed.
export const QUALIFYING = {
  eyebrow: "Special Enrollment Period",
  h2: "Did you recently have a life change?",
  intro:
    "A Special Enrollment Period lets you enroll outside of open enrollment when your life changes. You may qualify if you recently:",
  events: [
    { icon: "shield", label: "Lost or losing health coverage" },
    { icon: "gift", label: "Turned 26" },
    { icon: "heart", label: "Got married" },
    { icon: "baby", label: "Had a baby or adopted" },
    { icon: "mapPin", label: "Moved to a new area" },
    { icon: "briefcase", label: "Lost coverage through a job" },
  ],
  close: "If any of these sound like you, you may be able to get covered now.",
};

// ─── How it works (Solution — 3 steps) ───
export const HOW_IT_WORKS = {
  eyebrow: "How it works",
  h2: "Getting covered is simple.",
  steps: [
    {
      icon: "clipboardCheck",
      step: "Step 1",
      title: "Check your eligibility",
      body: "Answer a few quick questions so we can see which plans and savings you may qualify for.",
    },
    {
      icon: "userCheck",
      step: "Step 2",
      title: "Talk to a licensed agent",
      body: "A real, licensed Insurance Masters agent reviews your options with you — personally, at no cost. We're an agency, not a call center.",
    },
    {
      icon: "badgeCheck",
      step: "Step 3",
      title: "Get enrolled",
      body: "Choose the plan that fits your budget and needs, and we'll help you enroll and stay covered with ongoing service.",
    },
  ],
};

// ─── Why Insurance Masters (differentiation) ───
export const WHY = {
  eyebrow: "Why Insurance Masters",
  h2: "A licensed agency that actually helps.",
  intro:
    "When you reach out, you work with real, licensed agents who take the confusion out of coverage — no pressure, no jargon, no call-center runaround.",
  benefits: [
    {
      icon: "shieldCheck",
      title: "A real, licensed agency — not a call center",
      body: "You work with people who know the plans and know your area — South Carolina, Florida, and Georgia.",
    },
    {
      icon: "users",
      title: "Personalized plan guidance",
      body: "We compare your options with you and explain them in plain language, so you understand exactly what you're getting.",
    },
    {
      icon: "lifeBuoy",
      title: "Ongoing service",
      body: "We don't disappear after you enroll — we're here for questions, changes, and renewals.",
    },
    {
      icon: "tag",
      title: "Plans as low as $0/month* for those who qualify",
      body: "Many individuals and families qualify for savings that cover their full monthly premium — *subject to income verification.",
    },
  ],
};

// ─── Trust strip ───
export const TRUST = {
  headline:
    "Trusted by tens of thousands of individuals and families across the Southeast.",
  points: [
    { icon: "shieldCheck", label: "Licensed in SC, FL & GA" },
    { icon: "users", label: "Personalized, human guidance" },
    { icon: "tag", label: "No cost to you" },
  ],
};

// ─── FAQ ───
export const FAQ = [
  {
    q: "How can health insurance be as low as $0/month?",
    a: "Through the Affordable Care Act, many individuals and families qualify for savings that can cover the full cost of their monthly premium. Whether you qualify — and for how much — depends on income verification. We'll help you find out for free.",
  },
  {
    q: "Can I really enroll right now?",
    a: "Yes. If you've had a qualifying life event (like losing coverage, turning 26, getting married, having a baby, or moving), a Special Enrollment Period may let you enroll now instead of waiting until open enrollment begins November 1.",
  },
  {
    q: "Is there a cost to work with Insurance Masters?",
    a: "No. Our licensed agents help you review and enroll in a plan at no cost to you.",
  },
  {
    q: "Are you a call center?",
    a: "No. We're a licensed insurance agency. When you reach out, you work with a real, licensed agent who provides personalized guidance and ongoing service.",
  },
  {
    q: "Which states do you serve?",
    a: "We're currently helping individuals and families in South Carolina, Florida, and Georgia.",
  },
];

// ─── Final CTA ───
export const FINAL_CTA = {
  eyebrow: "Get started",
  headline: "Ready to see what you qualify for?",
  body: "It takes about a minute, and there's no cost or obligation.",
  disclaimer: INCOME_DISCLAIMER,
};

// ─── Lead form ───
// Qualifier question shown on the select field.
export const QUALIFIER_QUESTION =
  "Have you recently experienced a qualifying life event (e.g., lost coverage, turned 26, got married, had a baby, or moved)?";
export const QUALIFIER_OPTIONS = ["Yes", "No"] as const;

// ─── Mega tracking — real Insurance Masters IDs. Meta Pixel INCLUDED. ───
export const TRACKING = {
  siteKey: "yp7rd14z0pmtvan0",
  siteId: "9e1ca792-6e1d-424f-9d21-d6e25290f9dc",
  gtmId: "GTM-T3MHBWQR",
  pixelId: "1061822174829723",
};

// Mega submission API expects snake_case keys: customer_id, site_id, source_provider.
// customerId is the REAL customer UUID and is DIFFERENT from siteId — do not confuse
// them (siteId as customerId returns HTTP 401 and silently drops every lead).
export const FORM = {
  customerId: "3e0e9ec7-729d-480a-af08-200f4d859f68",
  siteId: "9e1ca792-6e1d-424f-9d21-d6e25290f9dc",
  sourceProvider: "insurance-masters-landing",
  // snake_case mirrors for documentation + lint visibility:
  customer_id: "3e0e9ec7-729d-480a-af08-200f4d859f68",
  site_id: "9e1ca792-6e1d-424f-9d21-d6e25290f9dc",
};
