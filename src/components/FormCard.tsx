"use client";

import { useRef, useState } from "react";
import { useMegaLeadForm } from "@/hooks/useMegaLeadForm";
import {
  CTA,
  PHONE,
  PHONE_HREF,
  QUALIFIER_QUESTION,
  QUALIFIER_OPTIONS,
} from "@/lib/content";
import { Icon } from "@/components/icons";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    MegaTag?: {
      trackEvent?: (
        event: string,
        payload?: Record<string, unknown>
      ) => void;
    };
    fbq?: (...args: unknown[]) => void;
  }
}

// ─── Validation ───────────────────────────────────────────────────────

const EMAIL_RE =
  /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/;

// NANP: area code & exchange each start 2-9 and may not be an N11.
const NANP_RE =
  /^[2-9](?!11)\d{2}[2-9](?!11)\d{2}\d{4}$/;

type FieldKey =
  | "firstName"
  | "lastName"
  | "email"
  | "phone"
  | "qualifyingLifeEvent"
  | "consent";

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  qualifyingLifeEvent: string;
  consent: boolean;
}

const INITIAL: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  qualifyingLifeEvent: "",
  consent: false,
};

type FieldErrors = Partial<Record<FieldKey, string>>;

// Phone intentionally excluded because it is OPTIONAL.
const REQUIRED_ORDER: FieldKey[] = [
  "firstName",
  "lastName",
  "email",
  "qualifyingLifeEvent",
  "consent",
];

function validateField(
  key: FieldKey,
  value: string | boolean
): string | undefined {
  switch (key) {
    case "firstName":
      return String(value).trim()
        ? undefined
        : "First name is required.";

    case "lastName":
      return String(value).trim()
        ? undefined
        : "Last name is required.";

    case "email": {
      const v = String(value).trim();

      if (!v) {
        return "Email address is required.";
      }

      if (!EMAIL_RE.test(v)) {
        return "Please enter a valid email address.";
      }

      return undefined;
    }

    case "phone": {
      const digits = String(value).replace(/\D/g, "");

      // Phone is OPTIONAL.
      if (!digits) {
        return undefined;
      }

      // If provided, it must still be a valid 10-digit US number.
      if (digits.length !== 10) {
        return "Please enter a valid 10-digit phone number.";
      }

      if (!NANP_RE.test(digits)) {
        return "Please enter a valid US phone number.";
      }

      return undefined;
    }

    case "qualifyingLifeEvent":
      return value
        ? undefined
        : "Please select an option.";

    case "consent":
      return value === true
        ? undefined
        : "Please provide your consent to continue.";
  }
}

function validateAll(data: FormState): FieldErrors {
  const errors: FieldErrors = {};

  REQUIRED_ORDER.forEach((k) => {
    const err = validateField(k, data[k]);

    if (err) {
      errors[k] = err;
    }
  });

  return errors;
}

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 10);

  if (!digits) return "";

  if (digits.length <= 3) {
    return `(${digits}`;
  }

  if (digits.length <= 6) {
    return `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  }

  return `(${digits.slice(0, 3)}) ${digits.slice(
    3,
    6
  )}-${digits.slice(6)}`;
}

interface FormCardProps {
  idPrefix?: string;
  eyebrow?: string;
  heading?: string;
  subheading?: string;
  submitLabel?: string;
  routeSlug?: string;
  thankYouBody?: string;
}

export function FormCard({
  idPrefix = "hero",
  eyebrow = "No cost · No obligation",
  heading = "See if you qualify in 60 seconds",
  subheading = "No cost. No obligation.",
  submitLabel = CTA.primary,
  routeSlug,
  thankYouBody = "Thanks! A licensed agent will reach out shortly to walk you through your options — at no cost.",
}: FormCardProps) {
  const { submit } = useMegaLeadForm();

  const [data, setData] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] =
    useState<Partial<Record<FieldKey, boolean>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState(false);

  const inFlightRef = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const fieldRefs =
    useRef<Partial<Record<FieldKey, HTMLElement | null>>>({});

  const update = (
    k: keyof FormState,
    v: string | boolean
  ) => {
    setData((d) => ({
      ...d,
      [k]: v,
    }));

    setErrors((prev) => {
      const key = k as FieldKey;

      if (!prev[key]) {
        return prev;
      }

      const err = validateField(key, v);

      if (err) {
        return prev;
      }

      const next = {
        ...prev,
      };

      delete next[key];

      return next;
    });
  };

  const markTouched = (
    k: FieldKey,
    currentValue: string | boolean
  ) => {
    setTouched((t) => ({
      ...t,
      [k]: true,
    }));

    const err = validateField(k, currentValue);

    setErrors((prev) => {
      const next = {
        ...prev,
      };

      if (err) {
        next[k] = err;
      } else {
        delete next[k];
      }

      return next;
    });
  };

  // Tracking fires ONLY after successful submission.
  const fireTracking = (qualified: boolean) => {
    if (typeof window === "undefined") return;

    const route =
      routeSlug ||
      (typeof window !== "undefined"
        ? window.location.pathname
        : "/");

    const fields = {
      first_name: data.firstName.trim(),
      last_name: data.lastName.trim(),
      email: data.email.trim(),

      // Optional phone. Empty string is allowed.
      phone: data.phone.replace(/\D/g, ""),

      qualifying_life_event: data.qualifyingLifeEvent,
      form_route: route,
    };

    // 1) Mega optimizer
    window.MegaTag?.trackEvent?.(
      "form_submit",
      fields
    );

    // 2) GTM dataLayer
    window.dataLayer = window.dataLayer || [];

    window.dataLayer.push({
      event: "form_submit",
      ...fields,
    });

    // 3) Meta Pixel
    window.fbq?.("track", "Lead");

    // 4) Qualified lead
    if (qualified) {
      window.MegaTag?.trackEvent?.(
        "qualified_lead",
        fields
      );

      window.dataLayer.push({
        event: "qualified_lead",
        ...fields,
      });
    }
  };

  const focusFirstError = (
    allErrors: FieldErrors
  ) => {
    const firstBad = REQUIRED_ORDER.find(
      (k) => allErrors[k]
    );

    if (!firstBad) return;

    const el = fieldRefs.current[firstBad];

    try {
      (el as HTMLElement | null)?.focus({
        preventScroll: false,
      });
    } catch {
      el?.focus();
    }
  };

  const touchAll = () =>
    setTouched({
      firstName: true,
      lastName: true,
      email: true,
      phone: true,
      qualifyingLifeEvent: true,
      consent: true,
    });

  const doSubmit = async () => {
    if (
      inFlightRef.current ||
      submitting ||
      submitted
    ) {
      return;
    }

    inFlightRef.current = true;
    setSubmitting(true);
    setSubmitError(false);

    const qualified =
      data.qualifyingLifeEvent === "Yes";

    try {
      await submit({
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        email: data.email.trim(),

        // Optional phone.
        // If blank, an empty string is submitted.
        phone: data.phone.replace(/\D/g, ""),

        qualifyingLifeEvent:
          data.qualifyingLifeEvent,

        consent: data.consent,

        qualified,

        route_slug:
          routeSlug ||
          (typeof window !== "undefined"
            ? window.location.pathname
            : "/"),
      });

      fireTracking(qualified);
      setSubmitted(true);
    } catch (err) {
      console.error(
        "Form submission error:",
        err
      );

      setSubmitError(true);
    } finally {
      setSubmitting(false);
      inFlightRef.current = false;
    }
  };

  const handleValidateAndSubmit = () => {
    const allErrors = validateAll(data);

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      touchAll();
      focusFirstError(allErrors);
      return;
    }

    formRef.current?.requestSubmit();
  };

  const handleFormSubmit = (
    e: React.FormEvent
  ) => {
    e.preventDefault();

    const allErrors = validateAll(data);

    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      touchAll();
      focusFirstError(allErrors);
      return;
    }

    void doSubmit();
  };

  const cardBase =
    "bg-white border border-[var(--color-border)] shadow-card-lg";

  if (submitted) {
    return (
      <div
        className={`${cardBase} rounded-2xl p-8 md:p-10`}
      >
        <div className="flex flex-col items-center text-center gap-4">
          <div className="w-14 h-14 rounded-full flex items-center justify-center bg-[var(--color-success)]/10">
            <Icon
              name="check"
              className="w-7 h-7 text-[var(--color-success)]"
              strokeWidth={2.4}
            />
          </div>

          <h3 className="font-display text-2xl md:text-3xl text-[var(--color-text)]">
            You&apos;re all set.
          </h3>

          <p className="text-[var(--color-muted)] text-base leading-relaxed">
            {thankYouBody}
          </p>

          <p className="text-[var(--color-muted)] text-sm">
            Prefer to talk now? Call{" "}
            <span className="font-semibold text-[var(--color-text)] whitespace-nowrap">
              {PHONE}
            </span>
            .
          </p>
        </div>
      </div>
    );
  }

  const showErr = (k: FieldKey) =>
    Boolean(touched[k] && errors[k]);

  const errId = (k: FieldKey) =>
    `${idPrefix}-${k}-error`;

  const fieldCls =
    "w-full rounded-lg px-3.5 py-2.5 text-sm bg-white border border-[var(--color-border)] text-[var(--color-text)] placeholder:text-[var(--color-muted-soft)] transition-colors focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-gold)]/40";

  const inputCls = (k: FieldKey) =>
    `${fieldCls} ${
      showErr(k) ? "lp-input-error" : ""
    }`;

  return (
    <form
      ref={formRef}
      onSubmit={handleFormSubmit}
      noValidate
      aria-label="See if you qualify for a Special Enrollment Period"
      className={`${cardBase} rounded-2xl p-6 md:p-7 space-y-3.5`}
    >
      {/* Header */}
      <div className="space-y-1 mb-1">
        <p className="eyebrow">
          {eyebrow}
        </p>

        <h3 className="font-display text-xl md:text-[1.6rem] leading-tight text-[var(--color-text)]">
          {heading}
        </h3>

        <p className="text-sm text-[var(--color-muted)] leading-snug">
          {subheading}
        </p>
      </div>

      {/* First / Last */}
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label
            htmlFor={`${idPrefix}-firstName`}
            className="sr-only"
          >
            First name
          </label>

          <input
            ref={(el) => {
              fieldRefs.current.firstName = el;
            }}
            id={`${idPrefix}-firstName`}
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            placeholder="First name"
            value={data.firstName}
            onChange={(e) =>
              update(
                "firstName",
                e.target.value
              )
            }
            onBlur={(e) =>
              markTouched(
                "firstName",
                e.target.value
              )
            }
            className={inputCls("firstName")}
            aria-invalid={
              showErr("firstName") ||
              undefined
            }
            aria-describedby={
              showErr("firstName")
                ? errId("firstName")
                : undefined
            }
            disabled={submitting}
          />

          {showErr("firstName") && (
            <p
              id={errId("firstName")}
              role="alert"
              aria-live="polite"
              className="lp-field-error"
            >
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor={`${idPrefix}-lastName`}
            className="sr-only"
          >
            Last name
          </label>

          <input
            ref={(el) => {
              fieldRefs.current.lastName = el;
            }}
            id={`${idPrefix}-lastName`}
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            placeholder="Last name"
            value={data.lastName}
            onChange={(e) =>
              update(
                "lastName",
                e.target.value
              )
            }
            onBlur={(e) =>
              markTouched(
                "lastName",
                e.target.value
              )
            }
            className={inputCls("lastName")}
            aria-invalid={
              showErr("lastName") ||
              undefined
            }
            aria-describedby={
              showErr("lastName")
                ? errId("lastName")
                : undefined
            }
            disabled={submitting}
          />

          {showErr("lastName") && (
            <p
              id={errId("lastName")}
              role="alert"
              aria-live="polite"
              className="lp-field-error"
            >
              {errors.lastName}
            </p>
          )}
        </div>
      </div>

      {/* Email */}
      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="sr-only"
        >
          Email address
        </label>

        <input
          ref={(el) => {
            fieldRefs.current.email = el;
          }}
          id={`${idPrefix}-email`}
          name="email"
          type="email"
          required
          pattern="[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}"
          autoComplete="email"
          placeholder="Email address"
          value={data.email}
          onChange={(e) =>
            update(
              "email",
              e.target.value
            )
          }
          onBlur={(e) =>
            markTouched(
              "email",
              e.target.value
            )
          }
          className={inputCls("email")}
          aria-invalid={
            showErr("email") ||
            undefined
          }
          aria-describedby={
            showErr("email")
              ? errId("email")
              : undefined
          }
          disabled={submitting}
        />

        {showErr("email") && (
          <p
            id={errId("email")}
            role="alert"
            aria-live="polite"
            className="lp-field-error"
          >
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone - OPTIONAL */}
      <div>
        <label
          htmlFor={`${idPrefix}-phone`}
          className="sr-only"
        >
          Phone number (optional)
        </label>

        <input
          ref={(el) => {
            fieldRefs.current.phone = el;
          }}
          id={`${idPrefix}-phone`}
          name="phone"
          type="tel"
          inputMode="numeric"
          autoComplete="tel"
          placeholder="Phone number (10 digits)"
          value={data.phone}
          onChange={(e) =>
            update(
              "phone",
              formatPhone(e.target.value)
            )
          }
          onBlur={(e) =>
            markTouched(
              "phone",
              e.target.value
            )
          }
          className={inputCls("phone")}
          aria-invalid={
            showErr("phone") ||
            undefined
          }
          aria-describedby={
            showErr("phone")
              ? errId("phone")
              : undefined
          }
          disabled={submitting}
        />

        {showErr("phone") && (
          <p
            id={errId("phone")}
            role="alert"
            aria-live="polite"
            className="lp-field-error"
          >
            {errors.phone}
          </p>
        )}
      </div>

      {/* Qualifying life event */}
      <div>
        <label
          htmlFor={`${idPrefix}-qualifyingLifeEvent`}
          className="block text-[13px] font-medium leading-snug text-[var(--color-text)] mb-1.5"
        >
          {QUALIFIER_QUESTION}
        </label>

        <div className="relative">
          <select
            ref={(el) => {
              fieldRefs.current.qualifyingLifeEvent =
                el;
            }}
            id={`${idPrefix}-qualifyingLifeEvent`}
            name="qualifyingLifeEvent"
            required
            value={data.qualifyingLifeEvent}
            onChange={(e) => {
              update(
                "qualifyingLifeEvent",
                e.target.value
              );

              markTouched(
                "qualifyingLifeEvent",
                e.target.value
              );
            }}
            onBlur={(e) =>
              markTouched(
                "qualifyingLifeEvent",
                e.target.value
              )
            }
            className={`${inputCls(
              "qualifyingLifeEvent"
            )} appearance-none pr-9 ${
              data.qualifyingLifeEvent
                ? ""
                : "text-[var(--color-muted-soft)]"
            }`}
            aria-invalid={
              showErr(
                "qualifyingLifeEvent"
              ) || undefined
            }
            aria-describedby={
              showErr(
                "qualifyingLifeEvent"
              )
                ? errId(
                    "qualifyingLifeEvent"
                  )
                : undefined
            }
            disabled={submitting}
          >
            <option value="" disabled>
              Select one
            </option>

            {QUALIFIER_OPTIONS.map((o) => (
              <option
                key={o}
                value={o}
                className="text-[var(--color-text)]"
              >
                {o}
              </option>
            ))}
          </select>

          <ChevronDown />
        </div>

        {showErr(
          "qualifyingLifeEvent"
        ) && (
          <p
            id={errId(
              "qualifyingLifeEvent"
            )}
            role="alert"
            aria-live="polite"
            className="lp-field-error"
          >
            {errors.qualifyingLifeEvent}
          </p>
        )}
      </div>

      {/* SMS / Contact Consent */}
      <div>
        <label
          htmlFor={`${idPrefix}-consent`}
          className="flex items-start gap-2.5 cursor-pointer"
        >
          <input
            ref={(el) => {
              fieldRefs.current.consent = el;
            }}
            id={`${idPrefix}-consent`}
            name="consent"
            type="checkbox"
            required
            checked={data.consent}
            onChange={(e) => {
              update(
                "consent",
                e.target.checked
              );

              markTouched(
                "consent",
                e.target.checked
              );
            }}
            className="mt-0.5 h-4 w-4 shrink-0 rounded border-[var(--color-border)] text-[var(--color-primary)] accent-[var(--color-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
            aria-invalid={
              showErr("consent") ||
              undefined
            }
            aria-describedby={
              showErr("consent")
                ? errId("consent")
                : undefined
            }
            disabled={submitting}
          />

          <span className="text-xs leading-snug text-[var(--color-muted)]">
            I consent to being contacted by text,
            email, and phone.
          </span>
        </label>

        {showErr("consent") && (
          <p
            id={errId("consent")}
            role="alert"
            aria-live="polite"
            className="lp-field-error"
          >
            {errors.consent}
          </p>
        )}
      </div>

      {/* Submission Error */}
      {submitError && (
        <p
          role="alert"
          className="rounded-lg border border-[var(--color-error)] bg-[#fef3f2] px-3.5 py-2.5 text-sm leading-snug text-[var(--color-error)]"
        >
          Something went wrong submitting your
          details. Please try again — or call{" "}
          <a
            href={PHONE_HREF}
            className="font-semibold underline"
          >
            {PHONE}
          </a>
          .
        </p>
      )}

      {/* Submit */}
      <button
        type="button"
        onClick={handleValidateAndSubmit}
        disabled={submitting || submitted}
        className="mt-1 w-full rounded-lg px-6 py-3.5 font-semibold text-base bg-[var(--color-primary)] text-white shadow-cta transition-all hover:bg-[var(--color-primary-hover)] hover:-translate-y-0.5 active:translate-y-0 active:bg-[var(--color-primary-active)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-offset-2 disabled:bg-[var(--color-primary-disabled)] disabled:cursor-not-allowed disabled:translate-y-0 flex items-center justify-center gap-2"
      >
        {submitting
          ? "Submitting…"
          : submitLabel}

        {!submitting && (
          <Icon
            name="arrow"
            className="w-4 h-4"
            strokeWidth={2.4}
          />
        )}
      </button>

      {/* Privacy / reassurance */}
      <p className="flex items-center justify-center gap-1.5 text-xs text-center leading-relaxed text-[var(--color-muted)]">
        <Icon
          name="lock"
          className="w-3.5 h-3.5 text-[var(--color-muted)]"
          strokeWidth={2}
        />
        Your information is secure. No spam — we
        only use it to help with your coverage.
      </p>
    </form>
  );
}

function ChevronDown() {
  return (
    <svg
      className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--color-muted)]"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6-6-6" />
    </svg>
  );
}
