# Assets Inventory — KarrierXcel

All image assets are stored locally in `public/assets/`. No external hotlinking is used. Every asset below is either provided by the client, original artwork generated for KarrierXcel, or vector illustrations authored directly inside the project.

## Logo & Open Graph

| File | Source / Licence | Notes |
|---|---|---|
| `public/assets/logo.png` | Provided by client (KarrierXcel) | 793×713 PNG logo |
| `public/assets/og-image.png` | Original project asset (1200×630 PNG) | Social sharing Open Graph banner |

## Favicons & Icons

| File | Source / Licence | Notes |
|---|---|---|
| `public/icons/favicon-16x16.png` | Derived from `logo.png` | 16×16 PNG favicon |
| `public/icons/favicon-32x32.png` | Derived from `logo.png` | 32×32 PNG favicon |
| `public/icons/apple-touch-icon.png` | Derived from `logo.png` | 180×180 Apple touch icon |
| `public/icons/icon-192x192.png` | Derived from `logo.png` | 192×192 PWA icon |
| `public/icons/icon-512x512.png` | Derived from `logo.png` | 512×512 PWA icon |
| `src/app/icon.png` | Derived from `logo.png` | Next.js App Router icon (32px) |
| `src/app/apple-icon.png` | Derived from `logo.png` | Next.js App Router Apple icon (180px) |

## Editorial & Brand Illustrations (`public/assets/images/`)

| File | Origin / Licence | Description & Notes |
|---|---|---|
| `why-choose-us-woman.webp` | Original AI-generated bespoke illustration for KarrierXcel (`960×720` WebP, 23 KB) | Friendly young woman at modern desk workspace; replaces legacy `cta-illustration.webp` |
| `hero-illustration.webp` | KarrierXcel brand WebP (44 KB) | Hero focal artwork inside interactive 3D stage |
| `course-freelancing.webp` | KarrierXcel brand WebP (41 KB) | Used in "Freelancers & Solopreneurs" industry card |
| `circle-accent.svg` | Original project vector SVG | Recoloured to Navy Tint `#EAF0FB` |
| `eclipse-accent.svg` | Original project vector SVG | Recoloured to Warm Gold Tint `#FBF5E0` |
| `bento-expert-trainers.svg` | KarrierXcel (SVGO optimised) | Industry mentors illustration |
| `bento-skill-learning.svg` | KarrierXcel (SVGO optimised) | Practical learning illustration |
| `bento-timely-payouts.svg` | KarrierXcel (SVGO optimised) | 24–72h payouts illustration |
| `bento-verified-certification.svg` | KarrierXcel (SVGO optimised) | Verified digital certificates illustration |
| `faq-illustration.svg` | KarrierXcel (SVGO optimised) | FAQ section editorial visual |
| `topic-digital-marketing.svg` | KarrierXcel (SVGO optimised) | Digital marketing capability tile |
| `topic-ecommerce.svg` | KarrierXcel (SVGO optimised) | E-Commerce capability tile |
| `topic-instagram-mastery.svg` | KarrierXcel (SVGO optimised) | Instagram growth capability tile |
| `topic-sales.svg` | KarrierXcel (SVGO optimised) | Consultative sales capability tile |
| `topic-stock-marketing.svg` | KarrierXcel (SVGO optimised) | Financial literacy capability tile |
| `topic-video-editing.svg` | KarrierXcel (SVGO optimised) | Video editing capability tile |

## Per-Service & Category Artwork (`public/assets/services/`)

All **7 category illustrations** and **40 individual service illustrations** are **original semi-3D vector SVGs** authored specifically for KarrierXcel in the refined palette (`#B3263A` Crimson, `#14213D` Navy, `#C9A227` Gold, `#1F8A8A` Teal on `#FAF8F5` / `#FFFFFF` / `#F3F5F9`), zero external dependencies, all `< 250 KB`, and mapped centrally via `public/assets/services/services-images.json`.

| Group | Folder | Files | Licence / Origin |
|---|---|---|---|
| Category headers & Home cards (7) | `public/assets/services/categories/` | `social-media-marketing.svg`, `paid-advertising.svg`, `website-development.svg`, `graphic-design-video.svg`, `seo-online-marketing.svg`, `automation-lead-management.svg`, `additional-services.svg` | Original vector SVGs created for KarrierXcel |
| Social Media Marketing (6) | `public/assets/services/social-media-marketing/` | `01-facebook-page-management.svg` … `06-social-media-growth-strategy.svg` | Original vector SVGs created for KarrierXcel |
| Paid Advertising Services (7) | `public/assets/services/paid-advertising/` | `07-facebook-ads-setup-management.svg` … `13-retargeting-remarketing-ads.svg` | Original vector SVGs created for KarrierXcel |
| Website & Development (5) | `public/assets/services/website-development/` | `14-business-website-design.svg` … `18-website-redesign-maintenance.svg` | Original vector SVGs created for KarrierXcel |
| Graphic Design & Video Editing (5) | `public/assets/services/graphic-design-video/` | `19-canva-graphic-design.svg` … `23-reels-shorts-editing.svg` | Original vector SVGs created for KarrierXcel |
| SEO & Online Marketing (5) | `public/assets/services/seo-online-marketing/` | `24-search-engine-optimization-seo.svg` … `28-content-marketing.svg` | Original vector SVGs created for KarrierXcel |
| Automation & Lead Management (6) | `public/assets/services/automation-lead-management/` | `29-whatsapp-business-automation.svg` … `34-lead-follow-up-automation.svg` | Original vector SVGs created for KarrierXcel |
| Additional Services (6) | `public/assets/services/additional-services/` | `35-ai-chatbot-development.svg` … `40-online-reputation-management.svg` | Original vector SVGs created for KarrierXcel |

## Removed / Replaced Assets

- Deleted `cta-illustration.webp` (replaced by `why-choose-us-woman.webp`).
- Deleted old category `service-cat-*.webp` placeholders (replaced by the 7 category SVGs in `public/assets/services/categories/`).
- Deleted unused package visuals (`course-ai-chatgpt.webp`, `course-video-pro.webp`, `features-icon-1.svg`, `features-icon-2.svg`, `features-icon-3.svg`) after package section removal.

## Notes

1. **No unlicensed third-party stock or hotlinked images** — all files live in `public/assets/`.
2. **Swap-friendly per-service architecture** — clients can replace any file in `public/assets/services/` or update `services-images.json` (`.svg`, `.webp`, `.jpg`, `.jpeg`, `.png`, `< 250 KB`) without editing TypeScript; `npm run check:images` validates everything at build time.
3. **Client confirmation recommended** — confirm commercial ownership of legacy `karrierxcel.com` illustration files if carrying over brand graphics across domains.
