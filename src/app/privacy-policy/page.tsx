import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Insurance Masters",
  description:
    "Privacy Policy for Insurance Masters, LLC, including SMS and text messaging practices.",
};

export default function PrivacyPolicyPage(): React.ReactElement {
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
            href="/terms-and-conditions"
            className="text-sm font-semibold text-[var(--color-primary)] transition hover:text-[var(--color-gold)]"
          >
            Terms & Conditions
          </a>
        </div>
      </header>

      <div className="hr-accent" />

      <section className="px-5 py-12 md:px-8 md:py-16">
        <article className="mx-auto max-w-4xl rounded-[10px] border border-[var(--color-border)] bg-white p-6 shadow-card-lg md:p-10 lg:p-12">
          <div className="mb-10">
            <p className="eyebrow mb-3">Insurance Masters, LLC</p>

            <h1 className="font-display text-4xl font-bold leading-tight text-[var(--color-primary)] md:text-5xl">
              Privacy Policy
            </h1>

            <p className="mt-4 text-sm text-[var(--color-muted)]">
              Effective Date: August 12, 2026
            </p>
          </div>

          <div className="space-y-10 text-[15px] leading-7 text-[var(--color-muted)]">
            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Who We Are
              </h2>

              <p>
                Insurance Masters, LLC ("Insurance Masters," "we," "us," or
                "our") provides insurance information, consultation, enrollment
                assistance, and related services. This Privacy Policy explains
                how we collect, use, disclose, and protect information when you
                visit or interact with our website, landing pages, forms, and
                related online services.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Information We Collect
              </h2>

              <p>
                We may collect information that you voluntarily provide through
                consultation requests, contact forms, quote requests, enrollment
                inquiries, and other forms on our website. This information may
                include your name, email address, telephone number, insurance
                interests, and information you provide in connection with your
                request.
              </p>

              <p className="mt-4">
                When you visit our website, we may also automatically collect
                certain information about your browser, device, IP address,
                operating system, referring website, pages viewed, approximate
                location, cookies, and other usage information.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                How We Use Your Information
              </h2>

              <p>
                We may use information we collect to respond to inquiries,
                communicate with you about requested services, schedule
                consultations, provide insurance-related information, assist
                with enrollment inquiries, improve our website and services,
                analyze website usage, maintain security, prevent fraud, and
                comply with applicable laws and regulations.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Consultation and Service Communications
              </h2>

              <p>
                If you submit a consultation or contact request, we may use the
                contact information you provide to respond to your request,
                schedule appointments, provide requested information, and
                communicate with you regarding insurance services or your
                inquiry.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Cookies and Similar Technologies
              </h2>

              <p>
                We may use cookies, pixels, tags, analytics tools, and similar
                technologies to operate our website, remember preferences,
                understand website traffic, measure advertising performance,
                and improve our services. You may be able to control certain
                cookies through your browser settings.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Analytics and Advertising
              </h2>

              <p>
                We may use analytics and advertising technologies to understand
                how visitors interact with our website and to measure the
                effectiveness of our marketing. These technologies may collect
                information such as IP address, browser information, pages
                visited, referring pages, and interaction data.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Sharing of Information
              </h2>

              <p>
                We may share information with service providers and business
                partners that assist us with website operation, analytics,
                communications, customer support, scheduling, security, or
                other services necessary to operate our business.
              </p>

              <p className="mt-4">
                We may also disclose information when required by law, legal
                process, subpoena, court order, governmental request, or when
                reasonably necessary to protect our rights, property, users,
                or business.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                SMS and Text Messaging
              </h2>

              <p>
                Insurance Masters sends SMS/text messages only after a user
                provides affirmative consent to receive such messages.
                Consent to receive text messages is not a condition of
                purchasing goods or services.
              </p>

              <p className="mt-4">
                Depending on your request and the communications you have
                consented to receive, messages may relate to insurance
                inquiries, consultation scheduling, appointment reminders,
                follow-up communications, or other service-related updates.
              </p>

              <p className="mt-4">
                Message frequency varies. Message and data rates may apply.
                You may opt out at any time by replying <strong>STOP</strong>.
                For assistance, reply <strong>HELP</strong>.
              </p>

              <p className="mt-4">
                After receiving an opt-out request, Insurance Masters may send
                one final message confirming that the request has been
                processed. No further SMS messages will be sent unless you
                provide a new affirmative opt-in.
              </p>

              <p className="mt-4">
                Mobile opt-in information and consent will not be sold, rented,
                or shared with third parties or affiliates for their marketing
                or promotional purposes. Mobile information may be provided only
                to service providers that help us deliver the messaging service
                you requested. Text-message originator opt-in data and consent
                will not be shared with third parties for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Data Retention
              </h2>

              <p>
                We retain personal information for as long as reasonably
                necessary to provide services, respond to requests, maintain
                business records, comply with legal obligations, resolve
                disputes, and enforce agreements.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Data Security
              </h2>

              <p>
                We use reasonable administrative, technical, and organizational
                safeguards designed to protect personal information against
                unauthorized access, disclosure, alteration, or destruction.
                However, no method of transmission or electronic storage is
                completely secure.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Third-Party Links
              </h2>

              <p>
                Our website may contain links to third-party websites or
                services. Insurance Masters does not control those websites and
                is not responsible for their privacy practices. We encourage
                you to review the privacy policies of third-party websites you
                visit.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Children&apos;s Privacy
              </h2>

              <p>
                Our website is not directed toward children under the age of 13.
                We do not knowingly collect personal information from children
                under 13 through our website.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Privacy Rights and Choices
              </h2>

              <p>
                Depending on applicable law, you may have rights regarding the
                personal information we maintain about you, including the right
                to request access, correction, deletion, or information about
                our processing practices. You may also opt out of SMS messaging
                at any time by replying STOP to a received message.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Changes to This Privacy Policy
              </h2>

              <p>
                We may update this Privacy Policy from time to time to reflect
                changes in our practices, services, legal requirements, or
                operational needs. The updated version will be posted on this
                website with a revised effective date.
              </p>
            </section>

            <section>
              <h2 className="mb-3 font-display text-2xl font-bold text-[var(--color-primary)]">
                Contact Us
              </h2>

              <p>
                If you have questions about this Privacy Policy or our privacy
                practices, please contact Insurance Masters, LLC:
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
                href="/terms-and-conditions"
                className="text-[var(--color-primary)] hover:text-[var(--color-gold)]"
              >
                Terms & Conditions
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
