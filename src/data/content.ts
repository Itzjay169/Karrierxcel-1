export interface NavItem {
  label: string;
  href: string;
}

export interface StatItem {
  value: number;
  suffix: string;
  label: string;
  sublabel?: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  subtitle: string;
  description: string;
  deliverables: string[];
}

export interface PillarItem {
  title: string;
  description: string;
  iconName: "target" | "shield" | "sparkles" | "trending";
}

export interface IndustryCard {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface ChannelItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  metric: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  confirmWithClient?: boolean;
}

export interface TrustedLogo {
  name: string;
  src: string;
  width: number;
  height: number;
}

export const SITE_CONFIG = {
  brandName: "KarrierXcel",
  legalName: "KarrierXcel EdTech Private Limited",
  tagline: "Gyaan se kammi tak ka Safar",
  taglineEnglish: "From Knowledge to Career & Earning Excellence",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.karrierxcel.com",
  logo: {
    src: "/assets/logo.png",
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
    address: "Jagatpur, Cuttack, Odisha Pin- 754021",
    workingHours: "09:00 AM - 08:00 PM (Mon – Sat)",
    googleMapsEmbedUrl:
      "https://www.google.com/maps?q=Jagatpur,Cuttack,Odisha+754021&output=embed",
    googleMapsLink:
      "https://www.google.com/maps/search/?api=1&query=Jagatpur%2C+Cuttack%2C+Odisha+754021",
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

// Navbar strictly uses Home, Services, About Us, Contact per Project.md specification
export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const HERO_CONTENT = {
  eyebrow: "Gyaan se kammi tak ka Safar",
  headlineStart: "Turn Practical Skills Into",
  headlineHighlight: "Career & Earning Growth",
  description:
    "KarrierXcel bridges the gap between classroom knowledge and real-world employability. Master digital marketing, AI tools, communication, freelancing, and e-commerce with daily live mentorship and verified certification.",
  primaryCta: "Get Free Quote",
  secondaryCta: "Explore Services",
  heroImage: {
    src: "/assets/images/hero-illustration.webp",
    alt: "KarrierXcel learners mastering digital skills and career growth",
    width: 962,
    height: 862,
  },
  stats: [
    { value: 45, suffix: "+", label: "Skill Courses", sublabel: "Industry-curated modules" },
    { value: 1000, suffix: "+", label: "Active Learners", sublabel: "Across India" },
    { value: 98, suffix: "%", label: "Learner Satisfaction", sublabel: "Verified feedback" },
    { value: 72, suffix: "h", label: "Fast Payout Window", sublabel: "24–72 hr partner withdrawals" },
  ] satisfies StatItem[],
};

export const MARQUEE_NICHES: string[] = [
  "Digital Marketing",
  "AI & ChatGPT Productivity",
  "Freelancing Mastery",
  "Video Editing Pro",
  "E-Commerce Growth",
  "Instagram Branding",
  "Stock Market Literacy",
  "Communication & Public Speaking",
  "Consultative Sales",
  "Interview Readiness",
];

// Leave empty unless the client provides real partner/client brand logos
export const TRUSTED_LOGOS: TrustedLogo[] = [];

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
      src: "/assets/images/bento-skill-learning.svg",
      alt: "Skill-based practical learning at KarrierXcel",
      width: 480,
      height: 380,
    },
    small: [
      {
        src: "/assets/images/bento-expert-trainers.svg",
        alt: "Industry mentors guiding KarrierXcel students",
        width: 220,
        height: 180,
      },
      {
        src: "/assets/images/bento-verified-certification.svg",
        alt: "Verified digital certifications",
        width: 220,
        height: 180,
      },
      {
        src: "/assets/images/bento-timely-payouts.svg",
        alt: "Fast and transparent 24 to 72 hour payouts",
        width: 220,
        height: 180,
      },
    ],
  },
};

export const WHY_CHOOSE_US = {
  eyebrow: "Why Choose Us",
  title: "Where Strategy Meets Skill & Success",
  subtitle:
    "Practical training built around real market needs—not outdated theory.",
  illustration: {
    src: "/assets/images/why-choose-us-woman.webp",
    alt: "KarrierXcel learner mentoring and growth illustration",
    width: 960,
    height: 720,
  },
  benefits: [
    {
      title: "Skill-Based Learning",
      description:
        "Gain access to market-relevant courses designed to equip you with hands-on digital, AI, and communication skills.",
    },
    {
      title: "Expert Trainers & Live Sessions",
      description:
        "Learn directly from industry practitioners through interactive live sessions, practical demos, and Q&A guidance.",
    },
    {
      title: "Verified Certification",
      description:
        "Earn verifiable completion certificates that add credibility to your resume, freelance profile, and portfolio.",
    },
    {
      title: "Timely 24–72h Payouts & Refer & Earn",
      description:
        "Partner with confidence through transparent commission tracking and withdrawals credited within 24–72 hours.",
    },
  ],
  statTiles: [
    { value: "45+", label: "Practical Courses" },
    { value: "24–72h", label: "Payout Turnaround" },
    { value: "98%", label: "Satisfaction Rate" },
    { value: "Daily", label: "Live Mentorship" },
  ],
};

export const INDUSTRIES_SERVED: IndustryCard[] = [
  {
    title: "College Students & Freshers",
    description:
      "Build spoken English, interview confidence, and job-ready digital skills before graduation.",
    image: "/assets/images/topic-digital-marketing.svg",
    imageAlt: "College students and freshers skill track",
  },
  {
    title: "Freelancers & Solopreneurs",
    description:
      "Package high-demand skills like video editing, social branding, and AI workflows for global clients.",
    image: "/assets/images/course-freelancing.webp",
    imageAlt: "Freelancers and solopreneurs growth track",
  },
  {
    title: "Content Creators & Influencers",
    description:
      "Grow engaged communities with Instagram mastery, short-form video editing, and storytelling.",
    image: "/assets/images/topic-instagram-mastery.svg",
    imageAlt: "Content creators and Instagram branding track",
  },
  {
    title: "E-Commerce Sellers & Brands",
    description:
      "Launch storefronts, optimize product positioning, and convert traffic into loyal customers.",
    image: "/assets/images/topic-ecommerce.svg",
    imageAlt: "E-commerce sellers and digital retail track",
  },
  {
    title: "Sales & Growth Professionals",
    description:
      "Sharpen consultative persuasion, objection handling, and leadership communication.",
    image: "/assets/images/topic-sales.svg",
    imageAlt: "Consultative sales and communication track",
  },
  {
    title: "Working Professionals",
    description:
      "Adopt AI productivity systems and financial literacy to accelerate career mobility.",
    image: "/assets/images/topic-stock-marketing.svg",
    imageAlt: "Working professionals AI and market literacy track",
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
      "Every module prioritizes hands-on application over rote memorization so learners build usable skills quickly.",
    iconName: "target",
  },
  {
    title: "Integrity & Transparency",
    description:
      "Honest guidance, clear expectations, and reliable support from enrollment through certification and payouts.",
    iconName: "shield",
  },
  {
    title: "Future-Ready AI Fluency",
    description:
      "Modern AI tools and digital branding workflows embedded across programs to keep learners ahead of shifts.",
    iconName: "sparkles",
  },
  {
    title: "Empowering Independence",
    description:
      "Helping learners across Odisha and India turn knowledge into lasting confidence and sustainable growth.",
    iconName: "trending",
  },
];

// Authentic student testimonials sourced from karrierxcel.com (initials avatars; no portrait photos used per client confirmation rule)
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

// needs client review — updated FAQs matching the 7 service categories (+ Courses reference)
export const FAQS: FaqItem[] = [
  {
    id: "what-services-does-karrierxcel-offer",
    question: "What digital services does KarrierXcel offer?",
    answer:
      "KarrierXcel offers 40 structured services across 7 categories: Social Media Marketing, Paid Advertising Services (Meta, Google Search/Display & YouTube Ads), Website & Development, Graphic Design & Video Editing, SEO & Online Marketing, Automation & Lead Management (WhatsApp, CRM, Email & Funnels), plus Additional Services including AI chatbots, e-commerce, influencer, affiliate, and reputation management.",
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
      "Yes. Many businesses combine services from multiple categories — for example, Business Website Design or Landing Page Design alongside Meta Lead Generation Ads and WhatsApp Business Automation or CRM setup — so enquiries flow smoothly from ad click to follow-up.",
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
      "Yes. Whether you are launching your first website, running local lead generation ads, or scaling automation across WhatsApp and CRM, we tailor the scope cleanly around your goals without unnecessary retainers.",
  },
  {
    id: "working-hours-and-support",
    question: "How does ongoing support and maintenance work after launch?",
    answer:
      "We offer dedicated Website Redesign & Maintenance, Google Business Profile Management, ongoing ad monitoring, and scheduled WhatsApp/CRM check-ins. For support or enquiries, call +91 8596907823 or email info.karrierxcel@gmail.com.",
  },
];

export const CHANNELS_SECTION = {
  eyebrow: "Skill Ecosystems",
  title: "High-Impact Capabilities You Can Master",
  description:
    "Focused learning verticals crafted to match modern digital careers, creator workflows, and business growth.",
  channels: [
    {
      title: "E-Commerce",
      description: "Product positioning, online storefronts, and customer trust systems.",
      image: "/assets/images/topic-ecommerce.svg",
      imageAlt: "E-Commerce skill track icon",
      metric: "Storefront Blueprint",
    },
    {
      title: "Video Editing",
      description: "Short-form reels, commercial cuts, and high-retention pacing.",
      image: "/assets/images/topic-video-editing.svg",
      imageAlt: "Video editing skill track icon",
      metric: "Creator Workflows",
    },
    {
      title: "Digital Marketing",
      description: "Organic funnels, paid acquisition basics, and personal branding.",
      image: "/assets/images/topic-digital-marketing.svg",
      imageAlt: "Digital marketing skill track icon",
      metric: "Growth Funnels",
    },
    {
      title: "Stock Marketing",
      description: "Market fundamentals, disciplined analysis, and financial awareness.",
      image: "/assets/images/topic-stock-marketing.svg",
      imageAlt: "Stock market literacy icon",
      metric: "Market Literacy",
    },
    {
      title: "Instagram Mastery",
      description: "Profile optimization, content hooks, and audience monetization.",
      image: "/assets/images/topic-instagram-mastery.svg",
      imageAlt: "Instagram mastery icon",
      metric: "Audience Growth",
    },
    {
      title: "Sales Mastery",
      description: "Consultative persuasion, discovery calls, and ethical closing.",
      image: "/assets/images/topic-sales.svg",
      imageAlt: "Consultative sales icon",
      metric: "Conversion Skills",
    },
  ] satisfies ChannelItem[],
  highlightStats: [
    { value: "7", label: "Service Categories" },
    { value: "40", label: "Digital Services" },
    { value: "100%", label: "Practical Execution" },
    { value: "Mon–Sat", label: "Dedicated Support" },
  ],
};

export const ABOUT_PAGE_CONTENT = {
  storyEyebrow: "Our Story",
  storyTitle: "Practical Digital Services & Skill Growth Across India",
  storyParagraphs: [
    "Headquartered in Jagatpur, Cuttack, Odisha, KarrierXcel EdTech Private Limited helps businesses strengthen their digital presence while continuing to empower learners across India. From Social Media Marketing, Paid Advertising, and SEO to Website Development, Graphic Design, Video Editing, and WhatsApp/CRM Automation, our team builds cohesive growth systems under one roof.",
    "Across our 40 digital marketing, design, web, and automation services, we pair reliable creative and technical execution with structured mentoring for founders, creators, and growing teams.",
  ],
  mission:
    "To deliver reliable, transparent digital marketing, web development, creative, and lead-automation services for growing businesses while bridging practical digital capability across India.",
  vision:
    "To be a trusted partner for businesses seeking clear digital execution and for individuals turning practical knowledge ('Gyaan') into real-world progress.",
  teamEyebrow: "Leadership",
  teamTitle: "Meet the Minds Behind KarrierXcel",
  teamSubtitle:
    "Guided by educators, strategists, and innovators committed to learner success.",
  team: [
    {
      name: "Suvarajyoti Sahoo",
      role: "Founder & Visionary",
      bio: "Shapes KarrierXcel's mission and curriculum innovation to empower accessible skill education.",
      confirmWithClient: true,
    },
    {
      name: "Sushil",
      role: "Leadership & Growth Strategy",
      bio: "Guides platform direction, learner mentorship ecosystems, and strategic partnerships.",
      confirmWithClient: true,
    },
    {
      name: "Anup Biswal",
      role: "Head of R&D & Technology",
      bio: "Leads research and technical innovation to keep KarrierXcel programs aligned with modern tech trends.",
      confirmWithClient: true,
    },
  ] satisfies TeamMember[],
};

export const CTA_BAND = {
  eyebrow: "Start Your Journey",
  title: "Ready to grow your brand online?",
  description:
    "Talk to our team today for a tailored consultation across social media marketing, paid ads, website development, SEO, creative design, or automation.",
  primaryButton: "Get Free Quote",
  secondaryButton: "Call Now",
};
