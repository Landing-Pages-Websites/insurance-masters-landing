import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions | Insurance Masters",
  description:
    "Terms and Conditions governing use of the Insurance Masters website and services.",
};

export default function TermsAndConditionsPage(): React.ReactElement {
  return (
    <main className="min-h-screen bg-[var(--color-bg)] text-[var(--color-text)]">
      <header className="border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 md:px-8">
          <a
            href="/"
            className="font-display text-2xl font-bold tracking-tight text-[var(--color-primary)]"
          >
            Insurance Masters
          </a>

          <a
            href="/privacy-policy"
            className="text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-gold)]"
          >
            Privacy Policy
          </a>
        </div>
      </header>

      <div className="hr-accent" />

      <section className="px-5 py-12 md:px-8 md:py-16">
        <article className="mx-auto max-w-4xl rounded-[10px] border border-[var(--color-border)] bg-white p-6 shadow-card-lg md:p-10 lg:p-12">
          <div className="mb-10">
            <p className="eyebrow mb-3">Insurance Masters, LLC</p>

            <h1 className="font-display text-4xl font-bold leading-tight text-[var(--color-primary)] md:text-5xl">
              Terms and Conditions
            </h1>

            <p className="mt-4 text-sm text-[var(--color-muted)]">
              Effective Date: August 12, 2026
            </p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-[var(--color-muted)]">
            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Acceptance of These Terms
              </h2>

              <p>
                These Terms and Conditions ("Terms") govern your access to and
                use of websites, landing pages, forms, and online services
                operated by Insurance Masters, LLC ("Insurance Masters," "we,"
                "us," or "our"). By accessing or using our website, you agree
                to these Terms. If you do not agree with these Terms, please do
                not use the website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Website Use
              </h2>

              <p>
                The website is provided for informational and communication
                purposes. You may use the website only for lawful purposes and
                in accordance with these Terms.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Prohibited Activities
              </h2>

              <p>You agree not to:</p>

              <ul className="mt-4 list-disc space-y-2 pl-6">
                <li>
                  Use the website for unlawful, fraudulent, or abusive purposes.
                </li>
                <li>
                  Attempt to gain unauthorized access to the website or its
                  systems.
                </li>
                <li>
                  Interfere with the operation, security, or availability of
                  the website.
                </li>
                <li>
                  Submit false, misleading, or fraudulent information.
                </li>
                <li>
                  Copy, reproduce, distribute, or exploit website content
                  without authorization.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Information Submitted by Users
              </h2>

              <p>
                You are responsible for ensuring that information submitted
                through our forms is accurate and complete. By submitting
                information, you authorize Insurance Masters to use that
                information to respond to your request and provide requested
                insurance-related services or communications.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Consultation and Insurance Requests
              </h2>

              <p>
                Submitting an online form, sending an email, or contacting
                Insurance Masters does not automatically create an insurance
                policy, coverage agreement, or binding insurance contract.
              </p>

              <p className="mt-4">
                Insurance coverage cannot be bound, changed, added, or deleted
                solely through an online form, email, voicemail, or other
                website submission. Coverage is subject to the applicable
                policy terms, conditions, exclusions, eligibility requirements,
                carrier requirements, and confirmation by an appropriate
                licensed insurance professional.
              </p>

              <p className="mt-4">
                Not all insurance products, plans, carriers, or coverage
                options are available in every state.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                No Guarantee of Coverage or Results
              </h2>

              <p>
                Information provided through this website is general
                information and is not a guarantee that you will qualify for
                any particular insurance plan, premium, subsidy, benefit, or
                coverage.
              </p>

              <p className="mt-4">
                Insurance Masters does not guarantee approval for coverage,
                eligibility for government programs or subsidies, a particular
                premium, or any particular insurance outcome.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Intellectual Property
              </h2>

              <p>
                Unless otherwise stated, website content, including text,
                graphics, logos, images, designs, and other materials, is owned
                by or licensed to Insurance Masters and may be protected by
                applicable intellectual-property laws.
              </p>

              <p className="mt-4">
                You may not reproduce, distribute, modify, publish, transmit,
                sell, or otherwise exploit website content without prior written
                permission.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Third-Party Links
              </h2>

              <p>
                Our website may contain links to third-party websites,
                insurance carriers, service providers, or other resources.
                Insurance Masters does not control third-party websites and
                does not guarantee their availability, accuracy, security, or
                privacy practices.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Website Availability and Changes
              </h2>

              <p>
                We may modify, suspend, discontinue, or change any part of the
                website, content, features, or services at any time without
                notice. We do not guarantee that the website will always be
                available, uninterrupted, secure, or error-free.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Disclaimer of Warranties
              </h2>

              <p>
                To the maximum extent permitted by law, the website and its
                content are provided on an "as is" and "as available" basis.
                Insurance Masters makes no warranties, express or implied,
                regarding the accuracy, completeness, reliability,
                availability, or suitability of information provided through
                the website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Limitation of Liability
              </h2>

              <p>
                To the maximum extent permitted by applicable law, Insurance
                Masters and its affiliates, officers, employees, agents, and
                service providers will not be liable for indirect, incidental,
                consequential, special, or punitive damages arising from or
                related to your use of the website or reliance on information
                provided through the website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Indemnification
              </h2>

              <p>
                You agree to indemnify and hold harmless Insurance Masters and
                its affiliates, officers, employees, agents, and service
                providers from claims, liabilities, damages, losses, and
                expenses arising from your unlawful use of the website, violation
                of these Terms, or violation of the rights of another person or
                entity.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                SMS and Text Messaging Terms
              </h2>

              <p>
                Insurance Masters sends SMS/text messages only after a user
                provides affirmative consent through an applicable opt-in
                process.
              </p>

              <p className="mt-4">
                Messages may include responses to insurance inquiries,
                consultation scheduling, appointment reminders, follow-up
                communications, and other insurance service-related updates.
              </p>

              <p className="mt-4">
                Message frequency varies. Message and data rates may apply.
              </p>

              <p className="mt-4">
                You may unsubscribe from SMS messages at any time by replying
                <strong> STOP</strong>. For assistance, reply{" "}
                <strong>HELP</strong>.
              </p>

              <p className="mt-4">
                Consent to receive SMS messages is not a condition of purchasing
                goods or services.
              </p>

              <p className="mt-4">
                Mobile carriers are not liable for delayed or undelivered
                messages.
              </p>

              <p className="mt-4">
                Insurance Masters may modify, suspend, or discontinue the
                messaging program at any time.
              </p>

              <p className="mt-4">
                Participation in SMS messaging is also governed by our{" "}
                <a
                  href="/privacy-policy"
                  className="font-semibold text-[var(--color-primary)] underline"
                >
                  Privacy Policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Privacy Policy
              </h2>

              <p>
                Your use of the website is also subject to our{" "}
                <a
                  href="/privacy-policy"
                  className="font-semibold text-[var(--color-primary)] underline"
                >
                  Privacy Policy
                </a>
                , which describes how Insurance Masters collects and uses
                personal information.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Severability
              </h2>

              <p>
                If any provision of these Terms is determined to be invalid or
                unenforceable, the remaining provisions will remain in full
                force and effect to the extent permitted by law.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Changes to These Terms
              </h2>

              <p>
                Insurance Masters may update these Terms from time to time. Any
                updated Terms will be posted on this website and will become
                effective when posted unless otherwise stated.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Governing Law
              </h2>

              <p>
                These Terms are intended to be governed by the laws of the State
                of South Carolina and applicable federal laws of the United
                States, without regard to conflict-of-law principles.
              </p>

              <p className="mt-4 font-semibold text-[var(--color-text)]">
                This governing-law provision is subject to legal review and
                should be reviewed by qualified counsel before publication.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Contact Us
              </h2>

              <p>
                Questions regarding these Terms may be directed to Insurance
                Masters, LLC:
              </p>

              <div className="mt-4 rounded-lg bg-[var(--color-surface)] p-5">
                <p className="font-semibold text-[var(--color-text)]">
                  Insurance Masters, LLC
                </p>
                <p>332 Edgefield Road</p>
                <p>North Augusta, SC 29841</p>
                <p>
                  Phone:{" "}
                  <a
                    href="tel:8037610222"
                    className="font-semibold text-[var(--color-primary)] underline"
                  >
                    (803) 761-0222
                  </a>
                </p>
                <p>
                  Email:{" "}
                  <a
                    href="mailto:Service@InsuranceMasters.biz"
                    className="font-semibold text-[var(--color-primary)] underline"
                  >
                    Service@InsuranceMasters.biz
                  </a>
                </p>
              </div>
            </section>
          </div>

          <div className="mt-12 border-t border-[var(--color-border)] pt-6">
            <div className="flex flex-wrap gap-5 text-sm font-semibold">
              <a
                href="/privacy-policy"
                className="text-[var(--color-primary)] hover:text-[var(--color-gold)]"
              >
                Privacy Policy
              </a>

              <a
                href="/"
                className="text-[var(--color-primary)] hover:text-[var(--color-gold)]"
              >
                Back to Insurance Masters
              </a>
            </div>
          </div>
        </article>
      </section>
    </main>
  );
}
