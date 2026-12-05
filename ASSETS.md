# Assets Inventory — KarrierXcel

All image assets live locally inside one consolidated folder: `public/images/`. Zero external hotlinking and zero unused files are kept. Every manifest in `src/data/*.json` maps keys to active files in `public/images/`, and `npm run check:images` validates existence, format, size caps, and zero unused orphan assets before every build.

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

## Hero 3D Scene & Accent Tiles (`src/data/hero-images.json`)

The primary hero visual renders a bespoke transparent online learning & mentorship study scene (`public/images/hero-learning-scene.webp`, `1200×675` transparent WebP, `142.3 KB`) inside a multi-plane CSS 3D floating perspective stage, plus three 3D tile SVGs used on `InnerPageHero`:

| Key | File | Notes |
|---|---|---|
| `scene` | `public/images/hero-learning-scene.webp` | Primary transparent 3D floating study & mentorship scene |
| `poster` | `public/images/hero-learning-scene.webp` | Static fallback poster for `prefers-reduced-motion` |
| `tile-target` | `public/images/hero-tile-target.svg` | Floating 3D Target tile (`InnerPageHero`) |
| `tile-chart` | `public/images/hero-tile-chart.svg` | Floating 3D Chart tile (`InnerPageHero`) |
| `tile-globe` | `public/images/hero-tile-globe.svg` | Floating 3D Globe tile (`InnerPageHero`) |

## Industries We Serve 3D Illustrations (`src/data/industries-images.json`)

All **9 transparent SVG illustrations** (`900×600`, `< 150 KB` each) are original layered vector art authored for KarrierXcel:

| Industry Key | File | Origin |
|---|---|---|
| `e-commerce` | `public/images/industry-01-e-commerce.svg` | Original project SVG |
| `real-estate` | `public/images/industry-02-real-estate.svg` | Original project SVG |
| `education` | `public/images/industry-03-education.svg` | Original project SVG |
| `saas-technology` | `public/images/industry-04-saas-technology.svg` | Original project SVG |
| `retail-consumer` | `public/images/industry-05-retail-consumer.svg` | Original project SVG |
| `healthcare` | `public/images/industry-06-healthcare.svg` | Original project SVG |
| `food-restaurant` | `public/images/industry-07-food-restaurant.svg` | Original project SVG |
| `tours-travels` | `public/images/industry-09-tours-travels.svg` | Original project SVG |
| `and-many-more` | `public/images/industry-08-and-many-more.svg` | Original project SVG |

## Marketing Channels 3D Tiles (`src/data/channels-images.json`)

All **6 3D extruded tile SVGs** (`< 150 KB` each) + center hub PNG (`logo.png`) are active in `MarketingChannelsHub`:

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
| `main` | `public/images/about-main.webp` | `900×900` WebP (83 KB) | Original editorial studio photo |
| `small-1` | `public/images/about-small-1.webp` | `600×450` WebP (28 KB) | Original editorial studio photo |
| `small-2` | `public/images/about-small-2.webp` | `600×450` WebP (49 KB) | Original editorial studio photo |
| `small-3` | `public/images/about-small-3.webp` | `600×450` WebP (38 KB) | Original editorial studio photo |

## Editorial & 15 Service Posters (`src/data/services-images.json`)

- Active editorial assets: `public/images/why-choose-us.webp` (`1080×608` transparent WebP, `114.0 KB` in `WhyChooseUsSection`) and `public/images/faq-scene.webp` (`960×640` transparent WebP, `100.8 KB` in `HomePage` FAQ).
- **15 bespoke portrait raster posters** (`public/images/poster-01-*.webp` … `public/images/poster-15-*.webp`, `900×1350` WebP, all `< 95 KB`, zero service `.svg` files) mapped 1-to-1 to the 15 active services and 6 category headers via `src/data/services-images.json`.
