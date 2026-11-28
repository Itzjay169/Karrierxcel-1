# KarrierXcel — Digital Skills & Career Acceleration Platform

> **KarrierXcel EdTech Private Limited** — Gyaan se Kammi tak ka Safar
> Practical digital education in AI productivity, digital marketing, freelancing, spoken English, and career readiness.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router, Turbopack) |
| Language | TypeScript 6 (strict mode) |
| Styling | Tailwind CSS 4 (CSS-first config) |
| Forms | React Hook Form + Zod |
| Icons | Lucide React |
| Email | Nodemailer (SMTP) |
| Security | CSP with nonces, HSTS, CSRF double-submit, rate limiting, honeypot |

## Getting Started

### Prerequisites

- **Node.js** ≥ 20
- **npm** ≥ 10

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

### Quality Checks

```bash
npm run typecheck   # TypeScript strict check
npm run lint        # ESLint
npm run test        # Vitest unit tests
npm run test:e2e    # Playwright E2E tests
```

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Required | Description |
|---|---|---|
| `CSRF_SECRET` | Recommended | Random 32+ char secret for CSRF token signing in production |
| `SMTP_HOST` | SMTP Option | SMTP server hostname (e.g. `smtp.gmail.com`) |
| `SMTP_PORT` | SMTP Option | SMTP port (`465` for SSL, `587` for STARTTLS) |
| `SMTP_SECURE` | SMTP Option | `true` for TLS on port 465 |
| `SMTP_USER` | SMTP Option | SMTP username / email |
| `SMTP_PASS` | SMTP Option | SMTP password / app password |
| `ENQUIRY_FROM_EMAIL` | Optional | Sender "From" address (defaults to `info.karrierxcel@gmail.com`) |
| `ENQUIRY_TO_EMAIL` | Optional | Recipient email for enquiry forms (defaults to `info.karrierxcel@gmail.com`) |
| `RESEND_API_KEY` | Resend Option | Resend HTTP API key (takes precedence over SMTP if set) |
| `NEXT_PUBLIC_SITE_URL` | — | Public site URL (default: `https://www.karrierxcel.com`) |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | — | Cloudflare Turnstile site key (optional CAPTCHA) |
| `TURNSTILE_SECRET_KEY` | — | Cloudflare Turnstile secret key |

## Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── page.tsx            # Home page (14 sections)
│   ├── services/           # Services & Skill Bundles
│   ├── about/              # About Us
│   ├── contact/            # Contact page with form & map
│   ├── privacy-policy/     # Privacy Policy
│   ├── terms-of-service/   # Terms of Service
│   ├── api/csrf/           # CSRF token endpoint
│   ├── api/enquiry/        # Form submission endpoint
│   ├── layout.tsx          # Root layout (fonts, providers)
│   ├── error.tsx           # Error boundary
│   ├── not-found.tsx       # 404 page
│   ├── sitemap.ts          # Dynamic sitemap.xml
│   └── robots.ts           # Dynamic robots.txt
├── components/             # Shared UI components
│   ├── Navbar.tsx           # Sticky navigation with mobile drawer
│   ├── Footer.tsx           # 4-column footer
│   ├── QuoteForm.tsx        # Enquiry form (RHF + Zod + CSRF)
│   ├── QuoteModal.tsx       # Modal wrapper with focus trap
│   ├── QuoteModalContext.tsx # Modal state context
│   ├── FloatingWhatsApp.tsx  # Fixed WhatsApp CTA button
│   ├── AnimatedCounter.tsx   # Scroll-triggered number animation
│   ├── MotionReveal.tsx      # Scroll-reveal fade-up animation
│   ├── SectionEyebrow.tsx    # Section label badge
│   └── StructuredData.tsx    # JSON-LD schema
├── data/
│   └── content.ts          # ★ All site content — single source of truth
├── lib/
│   ├── validation.ts       # Zod schemas, WhatsApp URL builder
│   ├── security.ts         # CSRF, sanitisation, escaping
│   └── rate-limit.ts       # Sliding-window IP rate limiter
└── proxy.ts                # CSP nonce injection (Next.js 16 proxy)
```

## Editing Content

All text, images, stats, testimonials, and service details live in a single file:

```
src/data/content.ts
```

Edit this file to update any content across the site — no code changes needed.

## Deployment (Vercel)

1. Push this repo to GitHub
2. Import the repo in [Vercel](https://vercel.com)
3. Set all required environment variables in Vercel dashboard
4. Deploy — Vercel auto-detects Next.js

## Security

See [SECURITY.md](./SECURITY.md) for the full security implementation details.

## License

Proprietary — © 2026 KARRIERXCEL.COM. All rights reserved.
Designed & Developed by LUMENXO SOFTWARE PRIVATE LIMITED.
