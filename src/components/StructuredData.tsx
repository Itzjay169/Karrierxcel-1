import { SITE_CONFIG } from "@/data/content";

interface StructuredDataProps {
  nonce?: string;
}

export function StructuredData({ nonce }: StructuredDataProps) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_CONFIG.siteUrl}/#organization`,
        name: SITE_CONFIG.brandName,
        legalName: SITE_CONFIG.legalName,
        url: SITE_CONFIG.siteUrl,
        logo: `${SITE_CONFIG.siteUrl}${SITE_CONFIG.logo.src}`,
        email: SITE_CONFIG.contact.email,
        telephone: SITE_CONFIG.contact.phoneRaw,
        sameAs: SITE_CONFIG.socialLinks.map((s) => s.href),
      },
      {
        "@type": "EducationalOrganization",
        "@id": `${SITE_CONFIG.siteUrl}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        description:
          "Skill-based digital training, AI workflows, spoken English, and career acceleration platform in Jagatpur, Cuttack, Odisha.",
        url: SITE_CONFIG.siteUrl,
        image: `${SITE_CONFIG.siteUrl}/assets/og-image.png`,
        telephone: SITE_CONFIG.contact.phoneRaw,
        email: SITE_CONFIG.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Jagatpur",
          addressLocality: "Cuttack",
          addressRegion: "Odisha",
          postalCode: "754021",
          addressCountry: "IN",
        },
        openingHours: "Mo-Sa 09:00-20:00",
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      nonce={nonce}
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(organizationSchema),
      }}
    />
  );
}
