/**
 * Single source of truth for all 15 KarrierXcel services across 6 categories.
 * Every consumer — Services page, individual /services/[slug] pages, Home section,
 * Footer, Quote form dropdown, Zod server validation, sitemap, and JSON-LD —
 * imports from this file so nothing goes out of sync.
 */

import type { LucideIcon } from "lucide-react";
import servicesImagesManifest from "./services-images.json" with { type: "json" };
import {
  BarChart3,
  BookOpen,
  Bot,
  Brush,
  FileText,
  Film,
  Layout,
  Megaphone,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  PlayCircle,
  Search,
  Share2,
  ShoppingCart,
  Target,
  Users,
  Zap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

export type ServiceCategoryKey =
  | "social-media-marketing"
  | "paid-advertising"
  | "website-development"
  | "graphic-design-video"
  | "seo-online-marketing"
  | "automation-lead-management";

interface ServiceCategory {
  key: ServiceCategoryKey;
  label: string;
  intro: string;
  homeDescription: string;
  icon: LucideIcon;
  image: string;
  imageAlt: string;
  exampleServices: string[];
  featuredOnHome: boolean;
}

export interface ServiceItem {
  /** Unique numeric id (1–15) */
  id: number;
  /** URL-safe slug (e.g. facebook-instagram-ads-management) */
  slug: string;
  /** Exact service name */
  title: string;
  /** Parent category key */
  categoryKey: ServiceCategoryKey;
  /** Human-readable category label */
  categoryLabel: string;
  /** 1–2 sentence benefit-focused description */
  description: string;
  /** 3 concise deliverables shown on cards and detail pages */
  bullets: [string, string, string];
  /** lucide-react icon component */
  icon: LucideIcon;
  /** Service poster illustration path */
  image: string;
  imageAlt: string;
}

/* ------------------------------------------------------------------ */
/*  Categories (6 Featured Categories)                                 */
/* ------------------------------------------------------------------ */

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: "social-media-marketing",
    label: "Social Media Marketing",
    intro:
      "Build a consistent, engaging brand presence across social feeds and YouTube with structured content and community management.",
    homeDescription:
      "Full social media account management, audience engagement, and end-to-end YouTube channel growth.",
    icon: Share2,
    image: servicesImagesManifest.categories["social-media-marketing"],
    imageAlt: "Social Media Marketing",
    exampleServices: [
      "Social Media Management",
      "YouTube Channel Management",
    ],
    featuredOnHome: true,
  },
  {
    key: "paid-advertising",
    label: "Paid Advertising Services",
    intro:
      "Capture ready-to-buy prospects through targeted campaigns across Facebook, Instagram, Google Ads, and conversion lead funnels.",
    homeDescription:
      "Targeted Meta & Google Ads management paired with dedicated lead generation systems.",
    icon: Target,
    image: servicesImagesManifest.categories["paid-advertising"],
    imageAlt: "Paid Advertising Services",
    exampleServices: [
      "Facebook & Instagram Ads Management",
      "Google Ads Management",
      "Lead Generation Services",
    ],
    featuredOnHome: true,
  },
  {
    key: "website-development",
    label: "Website & Development",
    intro:
      "Create fast, mobile-responsive websites, scalable online stores, and high-converting campaign landing pages.",
    homeDescription:
      "Responsive business websites, full-featured e-commerce stores, and conversion-focused landing pages.",
    icon: MonitorSmartphone,
    image: servicesImagesManifest.categories["website-development"],
    imageAlt: "Website & Development",
    exampleServices: [
      "Website Design & Development",
      "E-commerce Website Development",
      "Landing Page Design",
    ],
    featuredOnHome: true,
  },
  {
    key: "graphic-design-video",
    label: "Graphic Design & Video Editing",
    intro:
      "Communicate your brand clearly with cohesive visual designs, Canva templates, and scroll-stopping Reels edits.",
    homeDescription:
      "Custom brand graphics, editable Canva assets, promotional videos, and short-form Reels creation.",
    icon: Palette,
    image: servicesImagesManifest.categories["graphic-design-video"],
    imageAlt: "Graphic Design & Video Editing",
    exampleServices: [
      "Graphic Design & Canva Design",
      "Video Editing & Reels Creation",
    ],
    featuredOnHome: true,
  },
  {
    key: "seo-online-marketing",
    label: "SEO & Online Marketing",
    intro:
      "Strengthen your organic visibility on Google Search, Google Maps, and authority content marketing channels.",
    homeDescription:
      "Technical & on-page SEO, Google Business Profile optimization, and lead-focused content marketing.",
    icon: Search,
    image: servicesImagesManifest.categories["seo-online-marketing"],
    imageAlt: "SEO & Online Marketing",
    exampleServices: [
      "SEO (Search Engine Optimization)",
      "Google Business Profile Management",
      "Content Marketing",
    ],
    featuredOnHome: true,
  },
  {
    key: "automation-lead-management",
    label: "Automation & Lead Management",
    intro:
      "Capture, qualify, and follow up on customer enquiries automatically through WhatsApp Business and AI-powered chatbots.",
    homeDescription:
      "Automated WhatsApp reply flows, interactive catalogs, and smart AI chatbot lead workflows.",
    icon: Zap,
    image: servicesImagesManifest.categories["automation-lead-management"],
    imageAlt: "Automation & Lead Management",
    exampleServices: [
      "WhatsApp Business Automation",
      "AI Chatbot & Marketing Automation",
    ],
    featuredOnHome: true,
  },
];

const CATEGORY_MAP = new Map<ServiceCategoryKey, ServiceCategory>(
  SERVICE_CATEGORIES.map((c) => [c.key, c]),
);

/* ------------------------------------------------------------------ */
/*  All 15 Official Services (Ordered to Match Client Spec)            */
/* ------------------------------------------------------------------ */

interface RawServiceDef {
  id: number;
  slug: string;
  title: string;
  categoryKey: ServiceCategoryKey;
  description: string;
  bullets: [string, string, string];
  icon: LucideIcon;
}

const RAW_SERVICES: RawServiceDef[] = [
  {
    id: 1,
    slug: "facebook-instagram-ads-management",
    title: "Facebook & Instagram Ads Management",
    categoryKey: "paid-advertising",
    description:
      "Grow your business with structured Meta ad campaigns combining pixel tracking, audience testing, high-converting creatives, and clear monthly reports.",
    bullets: [
      "Campaign setup & conversion pixel tracking",
      "Audience targeting, creatives & A/B tests",
      "Budget optimization & monthly performance reports",
    ],
    icon: Megaphone,
  },
  {
    id: 2,
    slug: "lead-generation-services",
    title: "Lead Generation Services",
    categoryKey: "paid-advertising",
    description:
      "Fill your pipeline with qualified enquiries through custom lead forms, focused landing funnels, and prompt CRM/WhatsApp routing.",
    bullets: [
      "Instant lead forms & conversion landing pages",
      "Lead qualification questions to lower cost per lead",
      "CRM & WhatsApp follow-up workflow integration",
    ],
    icon: Users,
  },
  {
    id: 3,
    slug: "social-media-management",
    title: "Social Media Management",
    categoryKey: "social-media-marketing",
    description:
      "Build a consistent, memorable social presence with organized content calendars, community engagement, profile optimization, and reach summaries.",
    bullets: [
      "Monthly content planning & scheduled posting",
      "Profile optimization & community engagement",
      "Clear monthly reach & activity reporting",
    ],
    icon: Share2,
  },
  {
    id: 4,
    slug: "website-design-development",
    title: "Website Design & Development",
    categoryKey: "website-development",
    description:
      "Launch a modern, fast, mobile-responsive business website built around clear navigation, SEO structure, and instant enquiry capture.",
    bullets: [
      "Custom mobile-responsive page design",
      "Fast-loading, SEO-ready page architecture",
      "Contact forms, WhatsApp button & ongoing support",
    ],
    icon: Layout,
  },
  {
    id: 5,
    slug: "e-commerce-website-development",
    title: "E-commerce Website Development",
    categoryKey: "website-development",
    description:
      "Launch a dependable online store built to sell 24/7 with structured product catalogs, mobile checkout UX, and secure payment gateways.",
    bullets: [
      "Product catalog, collections & search filters",
      "Secure payment gateway & shipping setup",
      "Mobile-first checkout & inventory management",
    ],
    icon: ShoppingCart,
  },
  {
    id: 6,
    slug: "seo-search-engine-optimization",
    title: "SEO (Search Engine Optimization)",
    categoryKey: "seo-online-marketing",
    description:
      "Strengthen your website's organic visibility on Google through technical audits, keyword mapping, on-page optimization, and local SEO fixes.",
    bullets: [
      "Technical crawl & site-health optimization",
      "Keyword research & on-page metadata tuning",
      "Internal linking & Search Console tracking",
    ],
    icon: Search,
  },
  {
    id: 7,
    slug: "google-ads-management",
    title: "Google Ads Management",
    categoryKey: "paid-advertising",
    description:
      "Reach high-intent prospects across Google Search, Display, Shopping, and YouTube with disciplined keyword bidding and conversion tracking.",
    bullets: [
      "Search, Display, Shopping & YouTube ad campaigns",
      "High-intent keyword & negative keyword setup",
      "Conversion tracking & transparent cost reporting",
    ],
    icon: Target,
  },
  {
    id: 8,
    slug: "graphic-design-canva-design",
    title: "Graphic Design & Canva Design",
    categoryKey: "graphic-design-video",
    description:
      "Stand out with cohesive marketing graphics including social posts, Stories, logos, banners, flyers, and editable brand-matched Canva templates.",
    bullets: [
      "Social media posts, Stories, logos & banners",
      "Reusable brand-matched Canva templates",
      "Print-ready exports & editable source files",
    ],
    icon: Brush,
  },
  {
    id: 9,
    slug: "video-editing-reels-creation",
    title: "Video Editing & Reels Creation",
    categoryKey: "graphic-design-video",
    description:
      "Turn raw footage into engaging vertical Reels, Shorts, and promo videos complete with opening hooks, paced cuts, subtitles, and sound design.",
    bullets: [
      "Instagram Reels & YouTube Shorts editing",
      "Dynamic captions, licensed music & motion polish",
      "Promo & ad video cuts tailored for high retention",
    ],
    icon: Film,
  },
  {
    id: 10,
    slug: "whatsapp-business-automation",
    title: "WhatsApp Business Automation",
    categoryKey: "automation-lead-management",
    description:
      "Respond instantly to customer enquiries 24/7 with structured WhatsApp Business greetings, interactive catalogs, chat labels, and reply flows.",
    bullets: [
      "Instant auto-replies, welcome & away flows",
      "Product catalog & structured quick-reply menus",
      "Organised chat labels & lead follow-up routing",
    ],
    icon: MessageSquare,
  },
  {
    id: 11,
    slug: "youtube-channel-management",
    title: "YouTube Channel Management",
    categoryKey: "social-media-marketing",
    description:
      "Turn your YouTube channel into a steady organic engine with complete channel branding, keyword-optimized titles/tags, custom thumbnails, and analytics.",
    bullets: [
      "Channel setup, banners & branding optimization",
      "SEO titles, descriptions, tags & thumbnails",
      "Consistent upload scheduling & growth reports",
    ],
    icon: PlayCircle,
  },
  {
    id: 12,
    slug: "content-marketing",
    title: "Content Marketing",
    categoryKey: "seo-online-marketing",
    description:
      "Attract, educate, and convert prospective buyers with search-informed blog articles, persuasive copywriting, and strategic content calendars.",
    bullets: [
      "Editorial calendar & search-informed topics",
      "SEO-focused blogs, service guides & copy",
      "Lead-generating content assets & tracking",
    ],
    icon: BookOpen,
  },
  {
    id: 13,
    slug: "landing-page-design",
    title: "Landing Page Design",
    categoryKey: "website-development",
    description:
      "Launch fast, conversion-focused single-page experiences crafted specifically for paid ad campaigns, service enquiries, and lead capture.",
    bullets: [
      "Conversion-focused section & CTA hierarchy",
      "Compelling copywriting & mobile-first forms",
      "Pixel/analytics tracking & lightning-fast loading",
    ],
    icon: FileText,
  },
  {
    id: 14,
    slug: "google-business-profile-management",
    title: "Google Business Profile Management",
    categoryKey: "seo-online-marketing",
    description:
      "Boost visibility on Google Maps and local search with profile verification, fresh photos and posts, review workflows, and call insights.",
    bullets: [
      "Profile setup, verification & category tuning",
      "Regular posts, photos & service updates",
      "Customer review replies & local call insights",
    ],
    icon: BarChart3,
  },
  {
    id: 15,
    slug: "ai-chatbot-marketing-automation",
    title: "AI Chatbot & Marketing Automation",
    categoryKey: "automation-lead-management",
    description:
      "Let smart automation handle repetitive customer questions, capture bookings 24/7, trigger follow-ups across website and WhatsApp, and streamline workflows.",
    bullets: [
      "Website & WhatsApp AI assistant setup",
      "Automated lead capture, qualification & bookings",
      "Smart follow-up & AI campaign workflows",
    ],
    icon: Bot,
  },
];

export const SERVICES: ServiceItem[] = RAW_SERVICES.map((raw) => {
  const cat = CATEGORY_MAP.get(raw.categoryKey)!;
  const manifestMap = servicesImagesManifest.services as Record<string, string>;
  return {
    ...raw,
    categoryLabel: cat.label,
    image: manifestMap[raw.slug] || cat.image,
    imageAlt: raw.title,
  };
});

/* ------------------------------------------------------------------ */
/*  Lookup & Validation Helpers                                        */
/* ------------------------------------------------------------------ */

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getServicesForCategory(
  categoryKey: ServiceCategoryKey,
): ServiceItem[] {
  return SERVICES.filter((s) => s.categoryKey === categoryKey);
}

/** Main 6 categories for Home section & Footer */
export const MAIN_SERVICE_CATEGORIES = SERVICE_CATEGORIES.filter(
  (c) => c.featuredOnHome,
);

/** Grouped service options for <optgroup> in QuoteForm */
export function getGroupedServiceOptions(): {
  label: string;
  options: string[];
}[] {
  return SERVICE_CATEGORIES.map((cat) => ({
    label: cat.label,
    options: SERVICES.filter((s) => s.categoryKey === cat.key).map(
      (s) => s.title,
    ),
  }));
}

export const EXTRA_SERVICE_OPTIONS = [
  "Multiple Services / Not Sure",
  "Something else",
] as const;

export const VALID_SERVICE_VALUES = [
  ...SERVICES.map((s) => s.title),
  ...EXTRA_SERVICE_OPTIONS,
] as const;
