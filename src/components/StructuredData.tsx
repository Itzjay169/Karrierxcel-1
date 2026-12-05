import { SITE_CONFIG } from "@/data/content";
import { SERVICES, SERVICE_CATEGORIES } from "@/data/services";
import { TEAM_LEADERS } from "@/data/team";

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
        founder: TEAM_LEADERS.map((leader) => ({
          "@type": "Person",
          name: leader.name,
          jobTitle: leader.role,
          worksFor: {
            "@id": `${SITE_CONFIG.siteUrl}/#organization`,
          },
        })),
        sameAs: SITE_CONFIG.socialLinks.map((s) => s.href),
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Digital Marketing, Development & Automation Services",
          itemListElement: SERVICE_CATEGORIES.map((cat) => ({
            "@type": "OfferCatalog",
            name: cat.label,
            itemListElement: SERVICES.filter(
              (s) => s.categoryKey === cat.key,
            ).map((svc) => ({
              "@type": "Service",
              name: svc.title,
              description: svc.description,
              url: `${SITE_CONFIG.siteUrl}/services/${svc.slug}`,
              provider: {
                "@type": "Organization",
                name: SITE_CONFIG.brandName,
              },
            })),
          })),
        },
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_CONFIG.siteUrl}/#localbusiness`,
        name: SITE_CONFIG.brandName,
        description:
          "Full-service digital marketing agency offering social media marketing, paid advertising, website development, SEO, graphic design, and marketing automation in Kataka, Odisha.",
        url: SITE_CONFIG.siteUrl,
        image: `${SITE_CONFIG.siteUrl}/images/og-image.png`,
        telephone: SITE_CONFIG.contact.phoneRaw,
        email: SITE_CONFIG.contact.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Khapuria, Linkroad Kataka, Madhupatna Colony, Near Baya Matha",
          addressLocality: "Kataka",
          addressRegion: "Odisha",
          postalCode: "753010",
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
