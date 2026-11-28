/**
 * Single source of truth for all 40 KarrierXcel services across 7 categories.
 * Every consumer — Services page, individual /services/[slug] pages, Home section,
 * Footer, Quote form dropdown, Zod server validation, sitemap, and JSON-LD —
 * imports from this file so nothing goes out of sync.
 *
 * NOTE (needs client review): All generated service descriptions, category
 * intros, and included bullet points below are drafted for client sign-off.
 */

import type { LucideIcon } from "lucide-react";
import {
  BarChart3,
  BookOpen,
  Bot,
  Brush,
  Cpu,
  FileText,
  Film,
  Filter,
  Globe,
  ImageIcon,
  Layers,
  Layout,
  Link2,
  Mail,
  MapPin,
  Megaphone,
  MessageSquare,
  MonitorSmartphone,
  Palette,
  PenTool,
  PlayCircle,
  Plug,
  RotateCcw,
  Scissors,
  Search,
  Share2,
  Shield,
  ShoppingCart,
  Store,
  Target,
  ThumbsUp,
  TrendingUp,
  UserCheck,
  Users,
  Video,
  Wrench,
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
  | "automation-lead-management"
  | "additional-services";

export interface ServiceCategory {
  key: ServiceCategoryKey;
  label: string;
  /** One-line intro for the category — needs client review */
  intro: string;
  /** Short card summary for Home category grid — needs client review */
  homeDescription: string;
  icon: LucideIcon;
  /** Local WebP category visual artwork */
  image: string;
  imageAlt: string;
  /** Example services shown on Home cards (3 titles from this category) */
  exampleServices: [string, string, string];
  /** True for the 6 main categories featured on Home */
  featuredOnHome: boolean;
}

export interface ServiceItem {
  /** Unique numeric id (1–40) */
  id: number;
  /** URL-safe slug (e.g. instagram-account-management) */
  slug: string;
  /** Exact service name as specified by the client */
  title: string;
  /** Parent category key */
  categoryKey: ServiceCategoryKey;
  /** Human-readable category label */
  categoryLabel: string;
  /** 1–2 sentence benefit-focused description — needs client review */
  description: string;
  /** 3 short bullet points of what is included — needs client review */
  bullets: [string, string, string];
  /** lucide-react icon component */
  icon: LucideIcon;
  /** Category illustration path */
  image: string;
  imageAlt: string;
}

/* ------------------------------------------------------------------ */
/*  Categories (7: 6 main + Additional Services)                       */
/* ------------------------------------------------------------------ */

// needs client review — generated category copy
export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    key: "social-media-marketing",
    label: "Social Media Marketing",
    intro:
      "Build a consistent, engaging brand presence across your social channels with structured content and community management.",
    homeDescription:
      "Consistent social media management, custom post design, Reels creation, and tailored growth strategies.",
    icon: Share2,
    image: "/assets/images/service-cat-smm.webp",
    imageAlt: "Social media marketing illustration showing mobile feed and engagement metrics",
    exampleServices: [
      "Facebook Page Management",
      "Instagram Account Management",
      "Reels Creation & Editing",
    ],
    featuredOnHome: true,
  },
  {
    key: "paid-advertising",
    label: "Paid Advertising Services",
    intro:
      "Reach your target audience through structured paid campaigns across Meta, Google Search, Display, and YouTube.",
    homeDescription:
      "Targeted Meta lead ads, Google Search & Display campaigns, YouTube video ads, and remarketing.",
    icon: Target,
    image: "/assets/images/service-cat-ads.webp",
    imageAlt: "Paid advertising services illustration showing analytics and campaign targeting",
    exampleServices: [
      "Facebook Ads Setup & Management",
      "Google Search Ads",
      "Retargeting & Remarketing Ads",
    ],
    featuredOnHome: true,
  },
  {
    key: "website-development",
    label: "Website & Development",
    intro:
      "Create fast, mobile-responsive websites, high-converting landing pages, and scalable e-commerce storefronts.",
    homeDescription:
      "Responsive business sites, WordPress builds, e-commerce stores, landing pages, and ongoing care.",
    icon: MonitorSmartphone,
    image: "/assets/images/service-cat-web.webp",
    imageAlt: "Website design and development illustration showing desktop and mobile storefront interfaces",
    exampleServices: [
      "Business Website Design",
      "E-commerce Website Development",
      "Landing Page Design",
    ],
    featuredOnHome: true,
  },
  {
    key: "graphic-design-video",
    label: "Graphic Design & Video Editing",
    intro:
      "Communicate your brand clearly with cohesive visual identity, social banners, Canva assets, and short-form video edits.",
    homeDescription:
      "Logo & brand identity kits, Canva templates, banners, promotional videos, and Reels/Shorts editing.",
    icon: Palette,
    image: "/assets/images/service-cat-design.webp",
    imageAlt: "Graphic design and video editing illustration with pen nib and video timeline",
    exampleServices: [
      "Logo Design & Branding",
      "Social Media Banner Design",
      "Promotional Video Editing",
    ],
    featuredOnHome: true,
  },
  {
    key: "seo-online-marketing",
    label: "SEO & Online Marketing",
    intro:
      "Strengthen your organic visibility on search engines, Google Maps, YouTube, and content-driven channels.",
    homeDescription:
      "On-page & technical SEO, local map listings, Google Business Profile care, YouTube SEO, and content.",
    icon: Search,
    image: "/assets/images/service-cat-seo.webp",
    imageAlt: "SEO and online marketing illustration with search bar, trend graph, and location pin",
    exampleServices: [
      "Search Engine Optimization (SEO)",
      "Local SEO",
      "Google Business Profile Management",
    ],
    featuredOnHome: true,
  },
  {
    key: "automation-lead-management",
    label: "Automation & Lead Management",
    intro:
      "Capture, organize, and follow up on customer enquiries automatically through WhatsApp, CRM workflows, and email funnels.",
    homeDescription:
      "WhatsApp Business API & automation, CRM setup, email campaigns, funnels, and lead follow-ups.",
    icon: Zap,
    image: "/assets/images/service-cat-automation.webp",
    imageAlt: "Automation and lead management illustration showing connected messaging and CRM workflow",
    exampleServices: [
      "WhatsApp Business Automation",
      "CRM & Lead Management",
      "Email Marketing",
    ],
    featuredOnHome: true,
  },
  {
    key: "additional-services",
    label: "Additional Services",
    intro:
      "Expand your digital toolkit with AI chatbots, marketing automation, creator collaborations, affiliate setup, and reputation care.",
    homeDescription:
      "AI chatbots, marketing automation, e-commerce marketing, influencer & affiliate programs, and ORM.",
    icon: Layers,
    image: "/assets/images/service-cat-additional.webp",
    imageAlt: "Additional AI and digital growth services illustration",
    exampleServices: [
      "AI Chatbot Development",
      "Influencer Marketing",
      "Online Reputation Management",
    ],
    featuredOnHome: false,
  },
];

const CATEGORY_MAP = new Map<ServiceCategoryKey, ServiceCategory>(
  SERVICE_CATEGORIES.map((c) => [c.key, c]),
);

/* ------------------------------------------------------------------ */
/*  All 40 Services (needs client review on descriptions & bullets)    */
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

// needs client review — all generated descriptions & bullets
const RAW_SERVICES: RawServiceDef[] = [
  /* ── 1. Social Media Marketing (6) ── */
  {
    id: 1,
    slug: "facebook-page-management",
    title: "Facebook Page Management",
    categoryKey: "social-media-marketing",
    description:
      "Keep your Facebook business page active and informative with structured publishing, audience engagement, and clear monthly summaries.",
    bullets: [
      "Monthly content calendar & scheduling",
      "Comment and inbox moderation support",
      "Monthly page activity & reach summary",
    ],
    icon: ThumbsUp,
  },
  {
    id: 2,
    slug: "instagram-account-management",
    title: "Instagram Account Management",
    categoryKey: "social-media-marketing",
    description:
      "Build a cohesive Instagram presence with organised grid planning, Stories, hashtag research, and responsive community engagement.",
    bullets: [
      "Profile bio, highlights & grid alignment",
      "Consistent feed posts & Story workflows",
      "Relevant hashtag sets & audience engagement",
    ],
    icon: Megaphone,
  },
  {
    id: 3,
    slug: "social-media-content-creation",
    title: "Social Media Content Creation",
    categoryKey: "social-media-marketing",
    description:
      "Receive original copy, carousels, and visual concepts tailored to your brand voice and formatted for the platforms your audience uses.",
    bullets: [
      "Platform-adapted captions & messaging hooks",
      "Carousel & educational post frameworks",
      "Cross-channel content repurposing",
    ],
    icon: BookOpen,
  },
  {
    id: 4,
    slug: "social-media-post-design",
    title: "Social Media Post Design",
    categoryKey: "social-media-marketing",
    description:
      "Communicate offers, updates, and brand stories with clean, consistent graphics sized properly for feeds, Stories, and covers.",
    bullets: [
      "Reusable templates matching brand guidelines",
      "Launch, offer & announcement creatives",
      "Sized deliverables for feed & Story formats",
    ],
    icon: ImageIcon,
  },
  {
    id: 5,
    slug: "reels-creation-editing",
    title: "Reels Creation & Editing",
    categoryKey: "social-media-marketing",
    description:
      "Turn raw clips or product footage into engaging vertical short-form videos structured for Instagram Reels and Facebook.",
    bullets: [
      "Hook ideation & short-form structuring",
      "Paced cuts, captions & audio syncing",
      "Clean cover thumbnails ready to publish",
    ],
    icon: Film,
  },
  {
    id: 6,
    slug: "social-media-growth-strategy",
    title: "Social Media Growth Strategy",
    categoryKey: "social-media-marketing",
    description:
      "Follow a practical, goal-oriented roadmap that defines your content pillars, posting cadence, and audience engagement priorities.",
    bullets: [
      "Audience & competitor landscape review",
      "Clear content pillars & publishing cadence",
      "Trackable metrics & strategy checkpoints",
    ],
    icon: TrendingUp,
  },

  /* ── 2. Paid Advertising Services (7) ── */
  {
    id: 7,
    slug: "facebook-ads-setup-management",
    title: "Facebook Ads Setup & Management",
    categoryKey: "paid-advertising",
    description:
      "Plan, configure, and monitor targeted Facebook ad campaigns with structured audience segmentation and creative testing.",
    bullets: [
      "Campaign architecture & audience targeting",
      "Ad copy, creative variants & A/B testing",
      "Ongoing monitoring & performance reporting",
    ],
    icon: ThumbsUp,
  },
  {
    id: 8,
    slug: "instagram-ads-management",
    title: "Instagram Ads Management",
    categoryKey: "paid-advertising",
    description:
      "Connect with relevant audiences across Instagram Feed, Stories, and Reels using visual ad formats and disciplined conversion tracking.",
    bullets: [
      "Story, Reels & Feed ad placements",
      "Creative iteration & audience refinement",
      "Pixel/event tracking & clear cost breakdowns",
    ],
    icon: Megaphone,
  },
  {
    id: 9,
    slug: "meta-lead-generation-ads",
    title: "Meta Lead Generation Ads",
    categoryKey: "paid-advertising",
    description:
      "Collect structured enquiries directly within Facebook and Instagram using mobile-friendly instant lead forms synced to your workflow.",
    bullets: [
      "Friction-light Instant Form configuration",
      "Qualification questions to improve lead fit",
      "Sheet or CRM sync for fast team follow-up",
    ],
    icon: Users,
  },
  {
    id: 10,
    slug: "google-search-ads",
    title: "Google Search Ads",
    categoryKey: "paid-advertising",
    description:
      "Reach prospective customers actively searching for your products or services on Google with structured keyword and ad-copy campaigns.",
    bullets: [
      "High-intent keyword & negative keyword setup",
      "Responsive search ads & call/sitelink assets",
      "Conversion tracking & bid monitoring",
    ],
    icon: Search,
  },
  {
    id: 11,
    slug: "google-display-ads",
    title: "Google Display Ads",
    categoryKey: "paid-advertising",
    description:
      "Build consistent brand visibility across websites, news portals, and apps in the Google Display Network with clean responsive creatives.",
    bullets: [
      "Multi-size responsive & static banner sets",
      "Topic, affinity & placement targeting controls",
      "Placement exclusions & reach reporting",
    ],
    icon: Globe,
  },
  {
    id: 12,
    slug: "youtube-ads",
    title: "YouTube Ads",
    categoryKey: "paid-advertising",
    description:
      "Put your video message in front of relevant viewers through skippable in-stream, in-feed, and awareness campaigns on YouTube.",
    bullets: [
      "In-stream & in-feed format configuration",
      "Interest, keyword & channel targeting",
      "View-rate & call-to-action performance tracking",
    ],
    icon: PlayCircle,
  },
  {
    id: 13,
    slug: "retargeting-remarketing-ads",
    title: "Retargeting & Remarketing Ads",
    categoryKey: "paid-advertising",
    description:
      "Stay top-of-mind with people who already visited your website or engaged with your page through sequenced reminder campaigns.",
    bullets: [
      "Pixel & remarketing audience segment setup",
      "Tailored messaging for warm prospects",
      "Frequency controls & multi-platform delivery",
    ],
    icon: RotateCcw,
  },

  /* ── 3. Website & Development (5) ── */
  {
    id: 14,
    slug: "business-website-design",
    title: "Business Website Design",
    categoryKey: "website-development",
    description:
      "Present your company professionally with a mobile-responsive website designed around clear navigation, fast loading, and enquiry capture.",
    bullets: [
      "Custom mobile-responsive page layouts",
      "Contact forms, WhatsApp & map integration",
      "Clean on-page structure & speed hygiene",
    ],
    icon: Layout,
  },
  {
    id: 15,
    slug: "ecommerce-website-development",
    title: "E-commerce Website Development",
    categoryKey: "website-development",
    description:
      "Build a dependable online store featuring organised product catalogues, smooth checkout flows, and standard payment gateway setup.",
    bullets: [
      "Product catalogue, categories & filters",
      "Payment gateway & shipping zone configuration",
      "Order management & mobile checkout UX",
    ],
    icon: ShoppingCart,
  },
  {
    id: 16,
    slug: "landing-page-design",
    title: "Landing Page Design",
    categoryKey: "website-development",
    description:
      "Launch focused single-page experiences crafted specifically for ad campaigns, service enquiries, or event registrations.",
    bullets: [
      "Focused copy hierarchy & clear CTAs",
      "Lead form or WhatsApp click-through integration",
      "Fast mobile load & analytics event hooks",
    ],
    icon: FileText,
  },
  {
    id: 17,
    slug: "wordpress-website-development",
    title: "WordPress Website Development",
    categoryKey: "website-development",
    description:
      "Get an adaptable WordPress website with an intuitive editing dashboard so your team can update pages and articles effortlessly.",
    bullets: [
      "Clean theme setup & custom page templates",
      "Essential SEO, cache & security plugins",
      "Admin walkthrough for easy content edits",
    ],
    icon: Layers,
  },
  {
    id: 18,
    slug: "website-redesign-maintenance",
    title: "Website Redesign & Maintenance",
    categoryKey: "website-development",
    description:
      "Modernize an outdated website layout, resolve mobile or speed issues, and keep plugins, backups, and security updates on schedule.",
    bullets: [
      "Visual refresh & mobile UX improvements",
      "Scheduled updates, backups & health checks",
      "Bug fixes, broken link cleanup & uptime care",
    ],
    icon: Wrench,
  },

  /* ── 4. Graphic Design & Video Editing (5) ── */
  {
    id: 19,
    slug: "canva-graphic-design",
    title: "Canva Graphic Design",
    categoryKey: "graphic-design-video",
    description:
      "Receive clean, editable Canva templates and marketing graphics for social feeds, flyers, pitch decks, and brochures.",
    bullets: [
      "Editable Canva brand templates for your team",
      "Flyers, brochures & presentation slides",
      "Consistent typography & multi-format exports",
    ],
    icon: Brush,
  },
  {
    id: 20,
    slug: "logo-design-branding",
    title: "Logo Design & Branding",
    categoryKey: "graphic-design-video",
    description:
      "Establish a memorable visual identity with custom logo concepts, a defined colour palette, typography pairings, and usage basics.",
    bullets: [
      "Original logo concepts & revision rounds",
      "Brand colour palette & font pairing guide",
      "Print-ready vector & social icon exports",
    ],
    icon: PenTool,
  },
  {
    id: 21,
    slug: "social-media-banner-design",
    title: "Social Media Banner Design",
    categoryKey: "graphic-design-video",
    description:
      "Make a strong first impression on profile visitors with properly proportioned cover banners for Facebook, LinkedIn, and YouTube.",
    bullets: [
      "Exact safe-area sizing per social network",
      "Promotional, seasonal & campaign headers",
      "Desktop & mobile crop verification",
    ],
    icon: ImageIcon,
  },
  {
    id: 22,
    slug: "promotional-video-editing",
    title: "Promotional Video Editing",
    categoryKey: "graphic-design-video",
    description:
      "Turn product clips, testimonials, or brand footage into cohesive promo videos complete with clean pacing, titles, and balanced audio.",
    bullets: [
      "Story-paced cuts, transitions & colour balance",
      "Brand lower thirds, titles & motion callouts",
      "Licensed music sync & clean audio mix",
    ],
    icon: Video,
  },
  {
    id: 23,
    slug: "reels-shorts-editing",
    title: "Reels & Shorts Editing",
    categoryKey: "graphic-design-video",
    description:
      "Repurpose webinars, podcasts, or raw clips into dynamic vertical edits tailored for Instagram Reels and YouTube Shorts viewing.",
    bullets: [
      "Strong opening hooks & vertical framing",
      "Engaging dynamic subtitles & visual B-roll",
      "9:16 exports formatted for Reels & Shorts",
    ],
    icon: Scissors,
  },

  /* ── 5. SEO & Online Marketing (5) ── */
  {
    id: 24,
    slug: "search-engine-optimization-seo",
    title: "Search Engine Optimization (SEO)",
    categoryKey: "seo-online-marketing",
    description:
      "Strengthen your website's search engine readiness through technical audits, keyword mapping, on-page improvements, and structured metadata.",
    bullets: [
      "Technical crawl & site-health audit fixes",
      "Keyword research & on-page tag optimisation",
      "Internal linking & Search Console tracking",
    ],
    icon: Search,
  },
  {
    id: 25,
    slug: "local-seo",
    title: "Local SEO",
    categoryKey: "seo-online-marketing",
    description:
      "Help customers in your city or service area discover you more easily on local search results and map listings.",
    bullets: [
      "City & neighbourhood keyword targeting",
      "Consistent business name, address & phone citations",
      "Local landing page & schema recommendations",
    ],
    icon: MapPin,
  },
  {
    id: 26,
    slug: "google-business-profile-management",
    title: "Google Business Profile Management",
    categoryKey: "seo-online-marketing",
    description:
      "Keep your Google Business Profile complete, accurate, and active with updated categories, photos, posts, and timely review replies.",
    bullets: [
      "Profile setup, categories & services audit",
      "Regular updates, photos & offer posts",
      "Structured review monitoring & reply templates",
    ],
    icon: BarChart3,
  },
  {
    id: 27,
    slug: "youtube-seo",
    title: "YouTube SEO",
    categoryKey: "seo-online-marketing",
    description:
      "Help your YouTube videos get discovered through keyword-aligned titles, structured descriptions, chapters, tags, and clear thumbnails.",
    bullets: [
      "Topic & search-intent keyword research",
      "Optimised titles, descriptions & video chapters",
      "Playlist organisation & click-friendly thumbnails",
    ],
    icon: PlayCircle,
  },
  {
    id: 28,
    slug: "content-marketing",
    title: "Content Marketing",
    categoryKey: "seo-online-marketing",
    description:
      "Attract and educate prospective customers through well-researched blog posts, service guides, newsletters, and downloadable resources.",
    bullets: [
      "Search-informed editorial calendar",
      "Well-structured blog articles & resource pages",
      "Topic clusters & engagement performance review",
    ],
    icon: BookOpen,
  },

  /* ── 6. Automation & Lead Management (6) ── */
  {
    id: 29,
    slug: "whatsapp-business-automation",
    title: "WhatsApp Business Automation",
    categoryKey: "automation-lead-management",
    description:
      "Respond promptly to customer enquiries with structured WhatsApp Business greetings, quick-reply flows, labels, and product catalogues.",
    bullets: [
      "Business profile, hours & catalogue setup",
      "Automated welcome & away reply flows",
      "Organised chat labels & broadcast workflows",
    ],
    icon: MessageSquare,
  },
  {
    id: 30,
    slug: "crm-lead-management",
    title: "CRM & Lead Management",
    categoryKey: "automation-lead-management",
    description:
      "Keep every enquiry organised in one central CRM pipeline with clear deal stages, assignee ownership, and follow-up reminders.",
    bullets: [
      "Pipeline stage design & CRM configuration",
      "Automatic lead capture from website & ads",
      "Activity views, tags & team task reminders",
    ],
    icon: Users,
  },
  {
    id: 31,
    slug: "whatsapp-api-integration",
    title: "WhatsApp API Integration",
    categoryKey: "automation-lead-management",
    description:
      "Connect the official WhatsApp Business API to your forms, CRM, or e-commerce store for approved template alerts and multi-agent routing.",
    bullets: [
      "API onboarding & approved message templates",
      "Webhook sync with website forms & stores",
      "Automated order updates & multi-agent inbox",
    ],
    icon: Plug,
  },
  {
    id: 32,
    slug: "email-marketing",
    title: "Email Marketing",
    categoryKey: "automation-lead-management",
    description:
      "Stay connected with subscribers and past buyers through well-crafted newsletters, welcome sequences, and segmented email campaigns.",
    bullets: [
      "Subscriber list segmentation & hygiene",
      "Responsive email templates & automated drips",
      "Open, click & deliverability tracking",
    ],
    icon: Mail,
  },
  {
    id: 33,
    slug: "marketing-funnel-setup",
    title: "Marketing Funnel Setup",
    categoryKey: "automation-lead-management",
    description:
      "Design a cohesive customer journey linking your ads, landing pages, lead forms, and nurture messages into one connected system.",
    bullets: [
      "Lead capture page & thank-you step design",
      "Form-to-email & WhatsApp trigger wiring",
      "Conversion pixel & step drop-off tracking",
    ],
    icon: Filter,
  },
  {
    id: 34,
    slug: "lead-follow-up-automation",
    title: "Lead Follow-up Automation",
    categoryKey: "automation-lead-management",
    description:
      "Ensure incoming enquiries receive prompt acknowledgement and scheduled reminders across WhatsApp and email without manual copy-pasting.",
    bullets: [
      "Instant enquiry acknowledgement workflows",
      "Scheduled multi-step nurture reminders",
      "Sales-team notifications for warm replies",
    ],
    icon: Zap,
  },

  /* ── 7. Additional Services (6) ── */
  {
    id: 35,
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    categoryKey: "additional-services",
    description:
      "Deploy a helpful website or messaging assistant that answers common FAQs, collects visitor contact details, and routes enquiries smoothly.",
    bullets: [
      "Custom FAQ & lead-qualification flows",
      "Website widget or messaging channel setup",
      "Clean human handoff & conversation logs",
    ],
    icon: Bot,
  },
  {
    id: 36,
    slug: "ai-marketing-automation",
    title: "AI Marketing Automation",
    categoryKey: "additional-services",
    description:
      "Streamline repetitive marketing tasks by combining AI drafting assistants, content scheduling workflows, and automated lead routing.",
    bullets: [
      "Content & campaign workflow automation",
      "Enquiry tagging, enrichment & routing rules",
      "Team prompt playbooks & tool integration",
    ],
    icon: Cpu,
  },
  {
    id: 37,
    slug: "ecommerce-marketing",
    title: "E-commerce Marketing",
    categoryKey: "additional-services",
    description:
      "Promote your online catalogue across shopping ads, dynamic remarketing, abandoned-cart reminders, and retention email flows.",
    bullets: [
      "Product feed & shopping campaign setup",
      "Dynamic catalogue retargeting campaigns",
      "Cart recovery & repeat-buyer email flows",
    ],
    icon: Store,
  },
  {
    id: 38,
    slug: "influencer-marketing",
    title: "Influencer Marketing",
    categoryKey: "additional-services",
    description:
      "Connect your brand with relevant regional or niche creators through structured creator shortlisting, briefing, and deliverable coordination.",
    bullets: [
      "Niche & regional creator discovery & vetting",
      "Campaign briefs & deliverable coordination",
      "Post tracking & reach/engagement summary",
    ],
    icon: UserCheck,
  },
  {
    id: 39,
    slug: "affiliate-marketing",
    title: "Affiliate Marketing",
    categoryKey: "additional-services",
    description:
      "Set up and manage a structured referral and affiliate programme with clean tracking links, commission rules, and partner onboarding assets.",
    bullets: [
      "Commission tiers & tracking link configuration",
      "Partner onboarding kit & creative assets",
      "Referral attribution & payout reporting",
    ],
    icon: Link2,
  },
  {
    id: 40,
    slug: "online-reputation-management",
    title: "Online Reputation Management",
    categoryKey: "additional-services",
    description:
      "Monitor brand mentions and public reviews, encourage satisfied customers to share feedback, and respond professionally across platforms.",
    bullets: [
      "Review & brand-mention monitoring workflow",
      "Feedback collection link & card setup",
      "Thoughtful, brand-safe review response guides",
    ],
    icon: Shield,
  },
];

export const SERVICES: ServiceItem[] = RAW_SERVICES.map((raw) => {
  const cat = CATEGORY_MAP.get(raw.categoryKey)!;
  return {
    ...raw,
    categoryLabel: cat.label,
    image: cat.image,
    imageAlt: `${raw.title} — ${cat.label} service illustration`,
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

export type ValidServiceValue = (typeof VALID_SERVICE_VALUES)[number];
