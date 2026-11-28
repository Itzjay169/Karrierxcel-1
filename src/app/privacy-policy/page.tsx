import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "@/data/content";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy of ${SITE_CONFIG.brandName} — how we collect, use, and protect your personal information.`,
  alternates: { canonical: `${SITE_CONFIG.siteUrl}/privacy-policy` },
};

export default function PrivacyPolicyPage() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
      <h1 className="heading-hero font-extrabold text-[var(--ink)]">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-[var(--text)]">
        Last updated: 28 November 2026
      </p>

      <div className="prose-sm mt-8 max-w-none space-y-6 text-[var(--text)] [&_h2]:mb-2 [&_h2]:mt-8 [&_h2]:text-lg [&_h2]:font-bold [&_h2]:text-[var(--ink)]">
        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy describes how <strong>{SITE_CONFIG.legalName}</strong> (&ldquo;KarrierXcel&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, &ldquo;our&rdquo;)
          collects, uses, and protects personal information when you visit{" "}
          <Link href="/" className="text-[var(--red-600)] underline">karrierxcel.com</Link> or use our services.
        </p>

        <h2>2. Information We Collect</h2>
        <p><strong>Information you provide directly:</strong> name, mobile number, email address, college/company/website, service interest, and any project brief you submit via our enquiry forms or WhatsApp.</p>
        <p><strong>Automatically collected information:</strong> IP address, browser type, device type, pages visited, and timestamps. We do not use third-party analytics or tracking cookies unless you consent.</p>

        <h2>3. How We Use Your Information</h2>
        <ul className="list-disc space-y-1 pl-5">
          <li>To respond to your course or programme enquiry.</li>
          <li>To provide career counselling, mentorship, and course recommendations.</li>
          <li>To send operational emails relating to your enrolment or query.</li>
          <li>To improve our website and services.</li>
          <li>To comply with legal obligations.</li>
        </ul>
        <p>We will <strong>not</strong> sell, rent, or trade your personal information to third parties for marketing purposes.</p>

        <h2>4. Data Retention</h2>
        <p>We retain enquiry data for as long as necessary to fulfil the purposes for which it was collected, typically up to 24 months. You may request deletion at any time.</p>

        <h2>5. Data Security</h2>
        <p>We implement industry-standard security measures including HTTPS, rate limiting, CSRF protection, server-side validation, and secure email delivery. No method of electronic transmission is 100% secure; however, we strive to protect your information.</p>

        <h2>6. Cookies</h2>
        <p>Our site uses a strictly necessary CSRF cookie (&ldquo;kx_csrf&rdquo;) for form security. We do not set tracking or advertising cookies. If we ever integrate analytics, we will add a consent mechanism.</p>

        <h2>7. Third-Party Services</h2>
        <p>Enquiry form submissions may be delivered via third-party email providers (e.g., Gmail SMTP or Resend). The Google Maps embed on the Contact page is governed by Google&rsquo;s privacy policy.</p>

        <h2>8. Your Rights</h2>
        <p>Under applicable Indian data protection laws you have the right to access, correct, or delete your personal data. Contact us at <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[var(--red-600)] underline">{SITE_CONFIG.contact.email}</a> or call <a href={SITE_CONFIG.contact.phoneHref} className="text-[var(--red-600)] underline">{SITE_CONFIG.contact.phoneDisplay}</a>.</p>

        <h2>9. Children&rsquo;s Privacy</h2>
        <p>Our services are intended for individuals aged 18 and above. We do not knowingly collect data from children under 18.</p>

        <h2>10. Changes to This Policy</h2>
        <p>We may update this Privacy Policy from time to time. Changes will be posted on this page with a revised &ldquo;Last updated&rdquo; date.</p>

        <h2>11. Contact</h2>
        <p>
          For privacy-related queries, contact us at{" "}
          <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[var(--red-600)] underline">{SITE_CONFIG.contact.email}</a>,
          or write to us at: {SITE_CONFIG.contact.address}.
        </p>
      </div>

      <p className="mt-10 text-xs text-[var(--text)]">
        {SITE_CONFIG.copyrightNotice} {SITE_CONFIG.developerCredit.prefix}{" "}
        <a href={SITE_CONFIG.developerCredit.href} target="_blank" rel="noopener noreferrer" className="underline">{SITE_CONFIG.developerCredit.name}</a>
      </p>
    </article>
  );
}
