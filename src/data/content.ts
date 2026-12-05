import aboutImagesManifest from "./about-images.json" with { type: "json" };
import channelsImagesManifest from "./channels-images.json" with { type: "json" };
import industriesImagesManifest from "./industries-images.json" with { type: "json" };

interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  iconName?: "book" | "users" | "award" | "layers";
}

interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

interface PillarItem {
  title: string;
  description: string;
  iconName: "target" | "shield" | "sparkles" | "trending";
}

export interface IndustryTint {
  gradientFrom: string;
  gradientVia: string;
  gradientTo: string;
  headingColor: string;
  iconColor: string;
  badgeRing: string;
  glowColor: string;
}

export interface IndustryItem {
  key: string;
  title: string;
  description: string;
  iconName:
  | "cart"
  | "building"
  | "graduation"
  | "cpu"
  | "bag"
  | "heart"
  | "utensils"
  | "plane"
  | "sparkles";
  image: string;
  imageAlt: string;
  href: string;
  isCta?: boolean;
  tint: IndustryTint;
}

export interface MarketingChannelItem {
  key: string;
  title: string;
  description: string;
  coverageTag: string;
  image: string;
  imageAlt: string;
  side: "left" | "right";
  accentHex: string;
  href: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: "KarrierXcel",
  legalName: "KarrierXcel EdTech Private Limited",
  tagline: "Gyaan se kammi tak ka Safar",
  taglineEnglish: "From Knowledge to Career & Earning Excellence",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.karrierxcel.com",
  logo: {
    src: "/images/logo.png",
    width: 793,
    height: 713,
    alt: "KarrierXcel logo — Gyaan se kammi tak ka Safar",
  },
  contact: {
    phoneDisplay: "+91 85969 07823",
    phoneHref: "tel:+918596907823",
    phoneRaw: "+918596907823",
    whatsappDigits: "918596907823",
    email: "info.karrierxcel@gmail.com",
    emailHref: "mailto:info.karrierxcel@gmail.com",
    address:
      "Khapuria, Linkroad Kataka, Madhupatna Colony, Near Baya Matha, Kataka, Odisha Pin-753010",
    workingHours: "09:00 AM - 08:00 PM (Mon – Sat)",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Khapuria,Linkroad,Madhupatna+Colony,Cuttack,Odisha+753010&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Khapuria%2C+Linkroad+Kataka%2C+Madhupatna+Colony%2C+Near+Baya+Matha%2C+Kataka%2C+Odisha+753010",
  },
  socialLinks: [
    {
      name: "Telegram",
      href: "https://t.me/karrierxcel",
      handle: "@karrierxcel",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/karrierxcel_/",
      handle: "@karrierxcel_",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/17SHQRqAC6/",
      handle: "KarrierXcel",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/karrierxcel/",
      handle: "KarrierXcel",
    },
    {
      name: "WhatsApp Channel",
      href: "https://whatsapp.com/channel/0029Vb6TJow7T8be9od8I30u",
      handle: "KarrierXcel Updates",
    },
  ],
  copyrightNotice: "COPYRIGHT ©2026 KARRIERXCEL.COM ALL RIGHTS RESERVED.",
  developerCredit: {
    prefix: "Designed & Developed by",
    name: "LUMENXO SOFTWARE PRIVATE LIMITED",
    href: "https://lumenxo.com",
  },
} as const;

// Navbar strictly keeps Home, Services, About Us, Contact
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

// Confirm stats, rotating words, trust line, and Hindi tagline with client
export const HERO_CONTENT = {
  hindiTagline: "Gyaan se kamai tak ka safar",
  badge: "Digital Marketing That Delivers",
  headlineLine1: "Smart digital marketing",
  headlineLine2: "that turns your brand into",
  rotatingPhrases: [
    "more leads.",
    "more sales.",
    "more reach.",
    "lasting growth.",
  ],
  description:
  "From Facebook and Instagram to Google Ads, SEO, websites and WhatsApp automation, we build marketing that brings real customers, not just clicks. One team, every channel, clear results.",
  primaryCta: "Get Free Quote",
  secondaryCta: "Explore Services",
  trustLine: "Free strategy call · Reply within 24 hours",
  // Verified KarrierXcel baseline figures (confirm updated counts with client before publishing new metrics)
  stats: [
    {
      value: 45,
      suffix: "+",
      label: "Courses",
      iconName: "book",
    },
    {
      value: 100,
      suffix: "+",
      label: "Learners",
      iconName: "users",
    },
    {
      value: 98,
      suffix: "%",
      label: "Satisfaction",
      iconName: "award",
    },
    {
      value: 15,
      suffix: "",
      label: "Digital Marketing Services",
      iconName: "layers",
    },
  ] satisfies StatItem[],
};

export const MARQUEE_NICHES: string[] = [
  "Social Media Marketing",
  "Meta & Google Ads",
  "Search Engine Optimization",
  "Website & E-Commerce Builds",
  "WhatsApp Business Automation",
  "Reels & Promo Video Editing",
  "Brand Identity & Design",
  "CRM & Lead Funnels",
  "AI Chatbot Workflows",
  "Digital Skills Training",
];

const aboutManifest = aboutImagesManifest as Record<string, string>;

export const ABOUT_PREVIEW = {
  eyebrow: "About KarrierXcel",
  title: "Bridging Strategy, Digital Execution & Skill Growth",
  description:
    "Rooted in Cuttack, Odisha and serving clients and learners nationwide, KarrierXcel combines hands-on digital marketing, paid advertising, website development, SEO, and automation services with structured career-building programs.",
  values: [
    {
      title: "Goal-Oriented",
      description:
        "Every campaign, website build, and automation workflow is aligned with clear business outcomes.",
    },
    {
      title: "Transparent",
      description:
        "Clear scopes of work, straightforward reporting, and dependable communication at every milestone.",
    },
    {
      title: "Execution-Driven",
      description:
        "Practical digital execution spanning social media, paid ads, creative design, SEO, and lead management.",
    },
  ],
  collage: {
    main: {
      src: aboutManifest.main || "/images/about-main.webp",
      alt: "KarrierXcel digital marketing team collaborating around analytics dashboards",
      width: 900,
      height: 900,
    },
    small1: {
      src: aboutManifest["small-1"] || "/images/about-small-1.webp",
      alt: "Digital marketing strategist working on campaign planning in modern office",
      width: 600,
      height: 450,
    },
    small2: {
      src: aboutManifest["small-2"] || "/images/about-small-2.webp",
      alt: "Mentorship and social media calendar review session at KarrierXcel",
      width: 600,
      height: 450,
    },
    small3: {
      src: aboutManifest["small-3"] || "/images/about-small-3.webp",
      alt: "Creative designer and video editor producing brand visuals on dual screens",
      width: 600,
      height: 450,
    },
  },
};

export const WHY_CHOOSE_US = {
  eyebrow: "Why Choose Us",
  title: "Where Strategy Meets Skill & Success",
  subtitle:
  "Practical training and full-suite digital execution built around real market needs—not outdated theory.",
  illustration: {
    src: "/images/why-choose-us.webp",
    alt: "KarrierXcel learner mentoring, 3D skill icons, and digital growth illustration",
    width: 1080,
    height: 608,
  },
  benefits: [
    {
      title: "Skill-Based Learning & Execution",
      description:
      "Market-relevant digital skills paired with real-world execution across Meta Ads, SEO, web design, and automation.",
    },
    {
      title: "Dedicated Team & Live Sessions",
      description:
      "Collaborate directly with practitioners through responsive strategy calls, interactive demos, and clear guidance.",
    },
    {
      title: "Transparent Deliverables",
      description:
      "Structured roadmaps, clean reporting, and verifiable credentials that build credibility with customers and partners.",
    },
    {
      title: "Timely Payouts & Fast Turnaround",
      description:
      "Dependable campaign rollouts and transparent 24–72 hour partner withdrawals built on trust.",
    },
  ],
  statTiles: [
    { value: "15", label: "Digital Services" },
    { value: "6", label: "Service Categories" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "24h", label: "Response Window" },
  ],
};

const industryManifest = industriesImagesManifest as Record<string, string>;

// 8 core industries (shuffled order + Tours & Travels before And Many More) + "And Many More" CTA card last
export const INDUSTRIES_SERVED: IndustryItem[] = [
  {
    key: "healthcare",
    title: "Healthcare",
    description:
      "Build lasting patient trust for clinics and wellness practices using accurate local SEO, reputation care, and appointment-ready websites.",
    iconName: "heart",
    image: industryManifest.healthcare || "/images/industry-06-healthcare.svg",
    imageAlt: "3D illustration of medical cross shield, stethoscope, and heartbeat waveform",
    href: "/services?category=seo-online-marketing#seo-online-marketing",
    tint: {
      gradientFrom: "#ECFDF5",
      gradientVia: "#FFFFFF",
      gradientTo: "#D1FAE5",
      headingColor: "#0B5A41",
      iconColor: "#0B5A41",
      badgeRing: "#B9EED8",
      glowColor: "rgba(11, 90, 65, 0.14)",
    },
  },
  {
    key: "saas-technology",
    title: "SaaS & Technology",
    description:
      "Drive qualified product demos through technical SEO, high-clarity landing pages, Google Search Ads, and CRM lifecycle sequences.",
    iconName: "cpu",
    image: industryManifest["saas-technology"] || "/images/industry-04-saas-technology.svg",
    imageAlt: "3D illustration of laptop dashboard with analytics charts and cloud icon",
    href: "/services?category=seo-online-marketing#seo-online-marketing",
    tint: {
      gradientFrom: "#EAF9F5",
      gradientVia: "#FFFFFF",
      gradientTo: "#D5F2E9",
      headingColor: "#0B5A41",
      iconColor: "#12805C",
      badgeRing: "#BCE7D8",
      glowColor: "rgba(18, 128, 92, 0.14)",
    },
  },
  {
    key: "retail-consumer",
    title: "Retail & Consumer",
    description:
      "Boost neighbourhood store footfall and online orders with festive creative campaigns, Google Business Profile care, and WhatsApp catalogs.",
    iconName: "bag",
    image: industryManifest["retail-consumer"] || "/images/industry-05-retail-consumer.svg",
    imageAlt: "3D illustration of retail boutique storefront and shopping bags",
    href: "/services?category=automation-lead-management#automation-lead-management",
    tint: {
      gradientFrom: "#FFF0F2",
      gradientVia: "#FFFFFF",
      gradientTo: "#FCDFE4",
      headingColor: "#8F1D2E",
      iconColor: "#B3263A",
      badgeRing: "#F5C6CE",
      glowColor: "rgba(179, 38, 58, 0.14)",
    },
  },
  {
    key: "education",
    title: "Education",
    description:
      "Attract enrolled learners with trusted digital branding, admission lead funnels, and engaging Reels tailored for students and parents.",
    iconName: "graduation",
    image: industryManifest.education || "/images/industry-03-education.svg",
    imageAlt: "3D illustration of graduation cap over stacked books and globe",
    href: "/services?category=social-media-marketing#social-media-marketing",
    tint: {
      gradientFrom: "#F4EFFF",
      gradientVia: "#FFFFFF",
      gradientTo: "#E7DCFF",
      headingColor: "#48268A",
      iconColor: "#5830A6",
      badgeRing: "#DDD0FA",
      glowColor: "rgba(88, 48, 166, 0.14)",
    },
  },
  {
    key: "e-commerce",
    title: "E-commerce",
    description:
      "Turn casual browsers into repeat buyers with conversion-focused online stores, catalog ads, and automated cart-recovery flows.",
    iconName: "cart",
    image: industryManifest["e-commerce"] || "/images/industry-01-e-commerce.svg",
    imageAlt: "3D illustration of shopping cart filled with parcels and rising growth chart",
    href: "/services?category=website-development#website-development",
    tint: {
      gradientFrom: "#EAF5FF",
      gradientVia: "#FFFFFF",
      gradientTo: "#D7ECFF",
      headingColor: "#0B5085",
      iconColor: "#0B5085",
      badgeRing: "#CBE4FA",
      glowColor: "rgba(11, 80, 133, 0.14)",
    },
  },
  {
    key: "food-restaurant",
    title: "Food & Restaurant",
    description:
      "Fill dining tables and local delivery queues through mouth-watering Reels, hyperlocal ads, and review-driven Google Maps visibility.",
    iconName: "utensils",
    image: industryManifest["food-restaurant"] || "/images/industry-07-food-restaurant.svg",
    imageAlt: "3D illustration of gourmet serving cloche with five-star dining badge",
    href: "/services?category=social-media-marketing#social-media-marketing",
    tint: {
      gradientFrom: "#FEF8EA",
      gradientVia: "#FFFFFF",
      gradientTo: "#FDECC7",
      headingColor: "#754C06",
      iconColor: "#8A5B08",
      badgeRing: "#F7DC9F",
      glowColor: "rgba(138, 91, 8, 0.14)",
    },
  },
  {
    key: "real-estate",
    title: "Real Estate",
    description:
      "Capture high-intent property buyers through localized Meta Lead Ads, landing pages, and instant WhatsApp site-visit follow-ups.",
    iconName: "building",
    image: industryManifest["real-estate"] || "/images/industry-02-real-estate.svg",
    imageAlt: "3D illustration of modern residential home and brass property key",
    href: "/services?category=paid-advertising#paid-advertising",
    tint: {
      gradientFrom: "#FFF4EB",
      gradientVia: "#FFFFFF",
      gradientTo: "#FFE4D1",
      headingColor: "#8E340E",
      iconColor: "#A84114",
      badgeRing: "#FAD7BF",
      glowColor: "rgba(168, 65, 20, 0.14)",
    },
  },
  {
    key: "tours-travels",
    title: "Tours & Travels",
    description:
      "Attract holiday seekers and group bookings through destination Reels, holiday package landing pages, Google Ads, and instant WhatsApp itinerary replies.",
    iconName: "plane",
    image: industryManifest["tours-travels"] || "/images/industry-09-tours-travels.svg",
    imageAlt: "3D illustration of airplane flying over globe, suitcase, and travel destination pin",
    href: "/services?category=paid-advertising#paid-advertising",
    tint: {
      gradientFrom: "#ECFEFF",
      gradientVia: "#FFFFFF",
      gradientTo: "#CFFAFE",
      headingColor: "#0E5673",
      iconColor: "#0284C7",
      badgeRing: "#A5F3FC",
      glowColor: "rgba(2, 132, 199, 0.14)",
    },
  },
  {
    key: "and-many-more",
    title: "And Many More",
    description:
      "We craft custom digital strategies for every business — talk with our team to tailor a growth roadmap for your niche.",
    iconName: "sparkles",
    image: industryManifest["and-many-more"] || "/images/industry-08-and-many-more.svg",
    imageAlt: "3D geometric cluster symbolizing custom strategies for diverse industries",
    href: "/contact",
    isCta: true,
    tint: {
      gradientFrom: "#FBEDEF",
      gradientVia: "#FFFFFF",
      gradientTo: "#E5F6EE",
      headingColor: "#8F1D2E",
      iconColor: "#B3263A",
      badgeRing: "#F2CDD3",
      glowColor: "rgba(179, 38, 58, 0.14)",
    },
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery & Audit",
    subtitle: "Understand your brand & goals",
    description:
      "Speak with a KarrierXcel specialist via call or WhatsApp to review your current website, social profiles, audience, and business objectives.",
    deliverables: [
      "Initial consultation & requirements brief",
      "Audit of existing website, social, or ad accounts",
      "Recommended service mix across categories",
    ],
  },
  {
    step: "02",
    title: "Strategy & Scope",
    subtitle: "Clear roadmap & deliverables",
    description:
      "We outline exact deliverables across social media, paid advertising, website development, design, SEO, or automation before starting work.",
    deliverables: [
      "Channel priorities & campaign architecture",
      "Defined timelines & asset checklists",
      "Transparent scope & milestone sign-off",
    ],
  },
  {
    step: "03",
    title: "Creative & Technical Build",
    subtitle: "Design, content & systems setup",
    description:
      "Our team produces on-brand graphics, Reels, landing pages, SEO fixes, and CRM or WhatsApp automation flows tailored to your brand.",
    deliverables: [
      "Canva graphics, banners, branding & Reels editing",
      "Website, WordPress, or landing page development",
      "Pixel, analytics, WhatsApp & CRM integrations",
    ],
  },
  {
    step: "04",
    title: "Launch & Optimisation",
    subtitle: "Execute & refine consistently",
    description:
      "Campaigns, content calendars, search updates, and lead follow-up sequences go live with ongoing testing and audience refinement.",
    deliverables: [
      "Facebook, Instagram, Google & YouTube ad launches",
      "Consistent social publishing & community replies",
      "Creative iteration & targeting adjustments",
    ],
  },
  {
    step: "05",
    title: "Reporting & Growth",
    subtitle: "Clear insights & next steps",
    description:
      "Receive straightforward progress reports covering traffic, enquiries, and campaign activity so you can expand what works best.",
    deliverables: [
      "Plain-language monthly activity summaries",
      "Lead pipeline & conversion hygiene checks",
      "Ongoing maintenance & expansion planning",
    ],
  },
];

export const PILLARS: PillarItem[] = [
  {
    title: "Practicality First",
    description:
    "Every module and campaign prioritizes hands-on application over theory so clients and learners achieve usable progress fast.",
    iconName: "target",
  },
  {
    title: "Integrity & Transparency",
    description:
    "Honest guidance, clear expectations, and dependable support from project scope and execution through reporting.",
    iconName: "shield",
  },
  {
    title: "Future-Ready AI Fluency",
    description:
    "Modern AI tools, WhatsApp automation, and creative branding workflows embedded cleanly to keep you ahead.",
    iconName: "sparkles",
  },
  {
    title: "Empowering Growth",
    description:
    "Helping businesses and learners across Odisha and India turn strategy into lasting confidence and momentum.",
    iconName: "trending",
  },
];

// Authentic student testimonials sourced from karrierxcel.com
export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: "ankita-pal",
    name: "Ankita Pal",
    role: "Digital Branding Learner",
    quote:
      "KarrierXcel gave me the courage to believe in my own freedom of choice. The way I learned digital branding here has completely changed my perspective on building an independent career.",
  },
  {
    id: "nena-dora",
    name: "Nena Dora",
    role: "AI & Branding Learner",
    quote:
      "For me, KarrierXcel meant freedom from old limitations. With new skills, AI-driven learning, and branding strategies, I now feel prepared to stand out and lead my own independent journey.",
  },
  {
    id: "tapas-pradhan",
    name: "Tapas Pradhan",
    role: "Digital Branding & AI Track",
    quote:
      "KarrierXcel transformed how I look at opportunities. The digital branding course gave me clarity on building my personal image, while AI training opened doors to limitless possibilities.",
  },
  {
    id: "mikun-kumar-sahoo",
    name: "Mikun Kumar Sahoo",
    role: "AI Transformation Learner",
    quote:
      "KarrierXcel gave me the freedom to explore and learn at my own pace. With AI transformation as a key part of the journey, I feel ready to embrace the digital future with confidence.",
  },
  {
    id: "samir-kumar-behera",
    name: "Samir Kumar Behera",
    role: "Career Skills Graduate",
    quote:
      "Becoming self-independent was my biggest achievement through KarrierXcel. The platform encouraged me to learn new skills and gave me a roadmap to use them effectively in my career.",
  },
  {
    id: "lipa-sahoo",
    name: "Lipa Sahoo",
    role: "Digital Branding Graduate",
    quote:
      "What I loved about KarrierXcel is how it focused on developing new-age skills. The digital branding course was not just about theory but real applications that helped me showcase my work better.",
  },
  {
    id: "manas-pradhan",
    name: "Manas Pradhan",
    role: "AI Transformation Track",
    quote:
      "For me, KarrierXcel was about gaining self-independence. The AI transformation sessions helped me adapt to future technologies and made me confident about taking charge of my professional growth.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "what-services-does-karrierxcel-offer",
    question: "What digital services does KarrierXcel offer?",
    answer:
      "KarrierXcel offers 15 focused digital services across 6 categories: Social Media Marketing (Social Media Management & YouTube Channel Management), Paid Advertising (Facebook & Instagram Ads, Google Ads & Lead Generation), Website & Development (Websites, E-commerce & Landing Pages), Graphic Design & Video Editing (Canva Design & Reels Creation), SEO & Online Marketing (SEO, Google Business Profile & Content Marketing), plus WhatsApp Business Automation and AI Chatbot & Marketing Automation.",
  },
  {
    id: "how-to-choose-services",
    question: "How do I know which service or combination is right for my business?",
    answer:
      "You do not need to figure it out alone. Click 'Get Free Quote' anywhere on the site, select 'Multiple Services / Not Sure' if you want guidance, and tell us briefly about your business. Our team will recommend a practical starting mix based on your stage and goals.",
  },
  {
    id: "can-i-bundle-services",
    question: "Can I combine website design, social media, and lead automation together?",
    answer:
      "Yes. Many businesses combine services from multiple categories — for example, Website Design & Development or Landing Page Design alongside Facebook & Instagram Ads Management and WhatsApp Business Automation or AI Chatbot workflows — so enquiries flow smoothly from ad click to follow-up.",
  },
  {
    id: "how-does-getting-a-quote-work",
    question: "How do I request a quote or book a consultation?",
    answer:
      "Click 'Get Quote' on any service card (which pre-selects that exact service for you), submit the short enquiry form, or use 'Send via WhatsApp' to message us directly at +91 8596907823. We respond between 09:00 AM and 08:00 PM (Mon–Sat).",
  },
  {
    id: "custom-service-scopes",
    question: "Can services be tailored to my monthly budget and business stage?",
    answer:
      "Yes. Whether you are launching your first website, running local lead generation ads, or scaling automation across WhatsApp and AI chatbots, we tailor the scope cleanly around your goals without unnecessary retainers.",
  },
  {
    id: "working-hours-and-support",
    question: "How does ongoing support and maintenance work after launch?",
    answer:
      "We offer dedicated Google Business Profile Management, ongoing ad monitoring, social media management, and scheduled WhatsApp/automation check-ins. For support or enquiries, call +91 8596907823 or email info.karrierxcel@gmail.com.",
  },
];

const channelsManifest = channelsImagesManifest as Record<string, string>;

export const CHANNELS_SECTION = {
  eyebrow: "Marketing Channels",
  titleStart: "All your marketing channels,",
  titleHighlight: "connected under one roof.",
  subtitle:
    "Unify search, paid social, short-form video, WhatsApp automation, and SEO around one coordinated digital growth hub.",
  hubLogo: channelsManifest["hub-logo"] || "/images/logo.png",
  channels: [
    {
      key: "google-ads",
      title: "Google Ads",
      description: "Capture high-intent search buyers ready to enquire now.",
      coverageTag: "Search + Display + Remarketing",
      image: channelsManifest["google-ads"] || "/images/channel-google-ads.svg",
      imageAlt: "3D icon tile representing Google Ads",
      side: "left",
      accentHex: "#12805C",
      href: "/services?category=paid-advertising#google-ads-management",
    },
    {
      key: "meta-ads",
      title: "Meta Ads",
      description: "Reach precise demographics across Facebook and Instagram feeds.",
      coverageTag: "Facebook + Instagram + Lead Forms",
      image: channelsManifest["meta-ads"] || "/images/channel-meta-ads.svg",
      imageAlt: "3D icon tile representing Meta Ads",
      side: "left",
      accentHex: "#B3263A",
      href: "/services?category=paid-advertising#facebook-instagram-ads-management",
    },
    {
      key: "instagram",
      title: "Instagram",
      description: "Build vibrant community recall and direct-DM demand daily.",
      coverageTag: "Reels + Stories + Grid Branding",
      image: channelsManifest.instagram || "/images/channel-instagram.svg",
      imageAlt: "3D icon tile representing Instagram Growth",
      side: "left",
      accentHex: "#D6455A",
      href: "/services?category=social-media-marketing#social-media-management",
    },
    {
      key: "youtube",
      title: "YouTube",
      description: "Engage viewers with long-form authority and Shorts visibility.",
      coverageTag: "Channel Setup + Shorts + SEO",
      image: channelsManifest.youtube || "/images/channel-youtube.svg",
      imageAlt: "3D icon tile representing YouTube",
      side: "right",
      accentHex: "#B3263A",
      href: "/services?category=social-media-marketing#youtube-channel-management",
    },
    {
      key: "whatsapp",
      title: "WhatsApp",
      description: "Turn ad clicks into fast two-way conversations automatically.",
      coverageTag: "Business Flows + Catalog + Chatbots",
      image: channelsManifest.whatsapp || "/images/channel-whatsapp.svg",
      imageAlt: "3D icon tile representing WhatsApp Automation",
      side: "right",
      accentHex: "#12805C",
      href: "/services?category=automation-lead-management#whatsapp-business-automation",
    },
    {
      key: "seo",
      title: "SEO",
      description: "Earn durable organic visibility across Google Search and Maps.",
      coverageTag: "Technical + Local + Google Profile",
      image: channelsManifest.seo || "/images/channel-seo.svg",
      imageAlt: "3D icon tile representing Search Engine Optimization",
      side: "right",
      accentHex: "#0B5A41",
      href: "/services?category=seo-online-marketing#seo-search-engine-optimization",
    },
  ] satisfies MarketingChannelItem[],
  highlightChips: [
    { label: "Multi-Platform Management", iconName: "layers" },
    { label: "Audience-Led Strategy", iconName: "target" },
    { label: "Faster Lead Follow-Up", iconName: "zap" },
    { label: "Clear Progress Reporting", iconName: "chart" },
  ] as const,
};

export const ABOUT_PAGE_CONTENT = {
  storyEyebrow: "Our Story",
  storyTitle: "Practical Digital Services & Skill Growth Across India",
  storyParagraphs: [
    "Headquartered at Khapuria, Linkroad Kataka, Madhupatna Colony, Odisha, KarrierXcel EdTech Private Limited helps businesses strengthen their digital presence while continuing to empower learners across India. From Social Media Marketing, Paid Advertising, and SEO to Website Development, Graphic Design, Video Editing, and WhatsApp/CRM Automation, our team builds cohesive growth systems under one roof.",
    "Across our 15 digital marketing, design, web, and automation services, we pair reliable creative and technical execution with structured mentoring for founders, creators, and growing teams.",
  ],
  mission:
    "To deliver reliable, transparent digital marketing, web development, creative, and lead-automation services for growing businesses while bridging practical digital capability across India.",
  vision:
    "To be a trusted partner for businesses seeking clear digital execution and for individuals turning practical knowledge ('Gyaan') into real-world progress.",
  teamEyebrow: "Leadership",
  teamTitle: "Meet the Founders Behind KarrierXcel",
  teamSubtitle:
  "Guided by hands-on leadership committed to practical execution and measurable client progress.",
};

export const CTA_BAND = {
  eyebrow: "Start Your Journey",
  title: "Ready to grow your brand online?",
  description:
    "Talk to our team today for a tailored consultation across social media marketing, paid ads, website development, SEO, creative design, or automation.",
  primaryButton: "Get Free Quote",
  secondaryButton: "Call Now",
};
