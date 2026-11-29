# Assets Inventory — KarrierXcel

All image assets live locally inside one consolidated folder: `public/images/`. Zero external hotlinking is used. Every manifest in `src/data/*.json` maps keys to files in `public/images/` so any graphic can be swapped without editing TypeScript, and `npm run check:images` validates existence, format, and file size caps before every build.

## Logo & Open Graph

| File | Source / Licence | Notes |
|---|---|---|
| `public/images/logo.png` | Provided by client (KarrierXcel) | 793×713 PNG logo (Navbar, Footer, Marketing Hub Center) |
| `public/images/og-image.png` | Original project asset (1200×630 PNG) | Social sharing Open Graph banner (`+91 85969 07823`) |

## Favicons & Icons

| File | Source / Licence | Notes |
|---|---|---|
| `public/images/favicon-16x16.png` | Derived from `logo.png` | 16×16 PNG favicon |
| `public/images/favicon-32x32.png` | Derived from `logo.png` | 32×32 PNG favicon |
| `public/images/apple-touch-icon.png` | Derived from `logo.png` | 180×180 Apple touch icon |
| `public/images/icon-192x192.png` | Derived from `logo.png` | 192×192 PWA icon |
| `public/images/icon-512x512.png` | Derived from `logo.png` | 512×512 PWA icon |
| `src/app/icon.png` | Derived from `logo.png` | Next.js App Router icon (32px) |
| `src/app/apple-icon.png` | Derived from `logo.png` | Next.js App Router Apple icon (180px) |

## Hero 3D Scene & Accent Assets (`src/data/hero-images.json`)

The primary hero visual uses a bespoke Crimson-themed (`#B3263A` / `#D6455A`) 3D rocket-launching laptop illustration (`public/images/hero-rocket-stage.webp`, `1200×896` transparent WebP, `76.7 KB`) rendered in a layered interactive CSS 3D perspective stage, alongside vector accent layers (`< 150 KB` each) used in inner heroes and fallbacks:

| Key | File | Notes |
|---|---|---|
| `scene` | `public/images/hero-rocket-stage.webp` | Primary crimson 3D rocket-launching laptop scene (transparent WebP) |
| `laptop` | `public/images/hero-laptop.svg` | Sleek angled silver 3D laptop base |
| `rocket` | `public/images/hero-rocket.svg` | Pearl-white rocket with crimson nose/fins & green porthole |
| `flame` | `public/images/hero-flame.svg` | Flickering launch flame plume |
| `smoke` | `public/images/hero-smoke.svg` | Billowing mint-green & blush-rose smoke clouds |
| `tile-target` | `public/images/hero-tile-target.svg` | Floating 3D Target/Bullseye tile |
| `tile-megaphone` | `public/images/hero-tile-megaphone.svg` | Floating 3D Megaphone tile |
| `tile-globe` | `public/images/hero-tile-globe.svg` | Floating 3D Globe tile |
| `tile-chart` | `public/images/hero-tile-chart.svg` | Floating 3D Ascending Chart tile |
| `paper-plane` | `public/images/hero-plane.svg` | Crimsons origami paper plane |
| `plane-path` | `public/images/hero-plane-path.svg` | Emerald dashed loop curve |
| `sparkles` | `public/images/hero-sparkles.svg` | 4-point concave sparkles |
| `dots` | `public/images/hero-dots.svg` | 4×6 crimson dotted accent grid |
| `glow` | `public/images/hero-glow.svg` | Soft ivory/mint/rose radial aura |
| `poster` | `public/images/hero-rocket-stage.webp` | Static fallback poster for `prefers-reduced-motion` |

## Industries We Serve 3D Illustrations (`src/data/industries-images.json`)

All **8 transparent SVG illustrations** (`900×600`, `< 150 KB` each) are original layered vector art authored for KarrierXcel:

| Industry Key | File | Origin |
|---|---|---|
| `e-commerce` | `public/images/industry-01-e-commerce.svg` | Original project SVG |
| `real-estate` | `public/images/industry-02-real-estate.svg` | Original project SVG |
| `education` | `public/images/industry-03-education.svg` | Original project SVG |
| `saas-technology` | `public/images/industry-04-saas-technology.svg` | Original project SVG |
| `retail-consumer` | `public/images/industry-05-retail-consumer.svg` | Original project SVG |
| `healthcare` | `public/images/industry-06-healthcare.svg` | Original project SVG |
| `food-restaurant` | `public/images/industry-07-food-restaurant.svg` | Original project SVG |
| `and-many-more` | `public/images/industry-08-and-many-more.svg` | Original project SVG |

## Marketing Channels 3D Tiles (`src/data/channels-images.json`)

All **6 3D extruded tile SVGs** (`< 150 KB` each) + center hub PNG (`logo.png`) are original assets:

| Channel Key | File | Origin |
|---|---|---|
| `google-ads` | `public/images/channel-google-ads.svg` | Original 3D extruded SVG tile |
| `meta-ads` | `public/images/channel-meta-ads.svg` | Original 3D extruded SVG tile |
| `instagram` | `public/images/channel-instagram.svg` | Original 3D extruded SVG tile |
| `youtube` | `public/images/channel-youtube.svg` | Original 3D extruded SVG tile |
| `whatsapp` | `public/images/channel-whatsapp.svg` | Original 3D extruded SVG tile |
| `seo` | `public/images/channel-seo.svg` | Original 3D extruded SVG tile |
| `hub-logo` | `public/images/logo.png` | Client KarrierXcel logo PNG |

## About Us Collage Photos (`src/data/about-images.json`)

| Slot Key | File | Dimensions & Size | Origin |
|---|---|---|---|
| `main` | `public/images/about-main.webp` | `900×900` WebP (83 KB) | Original AI-generated bespoke studio editorial photo (`generate_image`) |
| `small-1` | `public/images/about-small-1.webp` | `600×450` WebP (28 KB) | Original AI-generated bespoke studio editorial photo (`generate_image`) |
| `small-2` | `public/images/about-small-2.webp` | `600×450` WebP (49 KB) | Original AI-generated bespoke studio editorial photo (`generate_image`) |
| `small-3` | `public/images/about-small-3.webp` | `600×450` WebP (38 KB) | Original AI-generated bespoke studio editorial photo (`generate_image`) |

## Team Founders (`src/data/team-images.json`)

| Founder Key | Target Filename when Supplied | Status |
|---|---|---|
| `sushil-nayak` | `public/images/team-sushil-nayak.webp` (`800×800`) | Awaiting client headshot (displays `"SN"` gradient ring initials) |
| `suvrajyoti-sahoo` | `public/images/team-suvrajyoti-sahoo.webp` (`800×800`) | Awaiting client headshot (displays `"SS"` gradient ring initials) |

## Editorial & Service Posters (`src/data/services-images.json`)

- Editorial visuals in `public/images/`: `why-choose-us-woman.webp`, `faq-illustration.svg`, `hero-illustration.webp`, `course-freelancing.webp`, `bento-*.svg`, `topic-*.svg`.
- **12 portrait raster service posters** (`public/images/svc-*.webp`, all `< 250 KB`, zero service `.svg` files) mapped across all **7 category headers** and **40 services** via `src/data/services-images.json`, validated by `npm run check:images`.
