import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for ${SITE_CONFIG.brandName} — the conditions governing your use of karrierxcel.com.`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/terms-of-service` },
};

export default function TermsOfServicePage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="heading-hero font-extrabold text-[var(--ink)]">
        Terms of Service
      </h1>
      <p className="mt-2 text-sm text-[var(--text)]">
        Last updated: 28 November 2026
      </p>

      <div className="prose-sm mt-8 max-w-none space-y-6 text-[var(--text)] [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[var(--ink)]">
        <h2>1. Introduction</h2>
        <p>
          Welcome to <strong>{SITE_CONFIG.legalName}</strong>. These Terms of Service (&ldquo;Terms&rdquo;) govern your use of our website at{" "}
          <Link href="/" className="text-[var(--red-600)] underline">karrierxcel.com</Link> and all related services. By accessing or using the Service you agree to be bound by these Terms and our{" "}
          <Link href="/privacy-policy" className="text-[var(--red-600)] underline">Privacy Policy</Link>.
        </p>

        <h2>2. Communications</h2>
        <p>By submitting an enquiry form or subscribing to our updates, you consent to receiving communications from KarrierXcel via email, phone, SMS, or WhatsApp regarding your query, enrolment, or relevant updates.</p>

        <h2>3. Content &amp; Intellectual Property</h2>
        <p>All content on this website — including text, graphics, logos, course materials, and software — is the property of {SITE_CONFIG.legalName} or used with permission. Unauthorised reproduction or distribution is prohibited.</p>

        <h2>4. Prohibited Uses</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>Violating any applicable national or international law or regulation.</li>
          <li>Exploiting, harming, or attempting to harm minors in any way.</li>
          <li>Sending unsolicited advertising or promotional material without prior written consent.</li>
          <li>Impersonating KarrierXcel, an employee, another user, or any other person or entity.</li>
          <li>Attempting to gain unauthorised access to the Service or its related systems.</li>
        </ul>

        <h2>5. Accounts</h2>
        <p>When you create an account or submit an enquiry, you guarantee you are at least 18 years old and that the information you provide is accurate and current.</p>

        <h2>6. Limitation of Liability</h2>
        <p>To the maximum extent permitted by applicable law, {SITE_CONFIG.legalName} shall not be liable for any indirect, punitive, incidental, special, consequential, or exemplary damages arising from your use of the Service.</p>

        <h2>7. Disclaimer</h2>
        <p>Your use of the Service is at your sole risk. The Service is provided on an &ldquo;AS IS&rdquo; and &ldquo;AS AVAILABLE&rdquo; basis without warranties of any kind.</p>

        <h2>8. Governing Law</h2>
        <p>These Terms shall be governed and construed in accordance with the laws of India. Any disputes shall be subject to the exclusive jurisdiction of courts in Cuttack, Odisha.</p>

        <h2>9. Changes to Terms</h2>
        <p>We may amend these Terms at any time by posting the revised terms on this page. Continued use of the Service constitutes acceptance of the amended Terms.</p>

        <h2>10. Contact</h2>
        <p>
          For questions about these Terms, contact us at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[var(--red-600)] underline">{SITE_CONFIG.contact.email}</a>{" "}
          or call <a href={SITE_CONFIG.contact.phoneHref} className="text-[var(--red-600)] underline">{SITE_CONFIG.contact.phoneDisplay}</a>.
        </p>
      </div>

      <p className="mt-10 text-xs text-[var(--text)]">
        {SITE_CONFIG.copyrightNotice} {SITE_CONFIG.developerCredit.prefix}{" "}
        <a href={SITE_CONFIG.developerCredit.href} target="_blank" rel="noopener noreferrer" className="underline">{SITE_CONFIG.developerCredit.name}</a>
      </p>
    </article>
  );
}
