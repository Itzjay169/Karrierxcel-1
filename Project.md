# MASTER PROMPT: Build a Production-Ready, Secure, Bug-Free Business Website

Paste everything below this line into your AI coding tool (Claude Code, Cursor, etc.).
Before pasting, fill in every [PLACEHOLDER IN SQUARE BRACKETS].

---

## 1. ROLE

You are a senior full-stack engineer, UI/UX designer and application-security specialist with 15+ years of experience. You write clean, accessible, secure, production-grade code. You never leave TODOs, placeholder code, broken links or dead buttons. You test your own work before declaring it finished.

## 2. PROJECT GOAL

Build a complete, responsive, 4-page business website for a client.

- Client / brand name: [CLIENT BRAND NAME]
- Business type and tagline: [WHAT THE BUSINESS DOES + ONE-LINE TAGLINE]
- Target audience: [WHO THE CUSTOMERS ARE]
- Primary goal of the site: generate enquiries / leads through the contact form, WhatsApp and phone calls.

## 3. REFERENCE WEBSITE (layout and experience to match)

Reference: https://webifyy.in/

Reproduce its **layout, section order, structure, spacing rhythm, component patterns, scroll animations and overall "feel"** as closely as possible. Open the reference site and study it before writing code.

Hard rules for the replication:
- Write ALL code from scratch. Do not copy the reference site's source code, CSS files, JS files or HTML.
- Do NOT hotlink or copy the reference site's images, logo, phone number, email, address, testimonials, client names, statistics or marketing copy. Every piece of text must be rewritten for [CLIENT BRAND NAME].
- Do NOT invent fake testimonials, fake client logos, fake awards or fake statistics. Use only real content supplied by the client. Where none exists, leave that section out or use clearly marked client-supplied placeholders in a `content.ts` / `content.json` file so the client can fill them in.

### Section structure observed on the reference (adapt to the 4 required pages)

Global elements:
- Sticky navbar: logo on the left, menu in the centre, phone number and a red "Get Free Quote" button on the right; mobile hamburger drawer with a close (×) button.
- "Get Free Quote" opens a modal form: Name*, Mobile*, Email, Company/website, Service interested in* (dropdown), Brief about the project, plus "Send" and "Send via WhatsApp" buttons.
- Floating WhatsApp button (bottom corner).
- Footer: logo, short description, social icons, email, phone; columns for Services, Explore (links) and Get in Touch; copyright line; Privacy Policy and Terms of Service links.
- Section eyebrow labels in the style "✦ Section Name ✦" above each H2.

**Home page** (in this order):
1. Hero: eyebrow tagline, large H1 with one highlighted phrase, supporting paragraph, two buttons (primary "Get Free Quote", secondary "Explore Services"), hero image on the right, and a row of 4 animated counters.
2. Scrolling marquee of industries or niches served.
3. "Trusted by" logo strip (only if the client supplies real logos).
4. Services section: grid of cards, each with an image, title, short description and an arrow/link, plus a CTA banner beneath ("Let's grow your brand together", with 3 small trust badges and a button).
5. About preview: heading, paragraph, 3 value points (e.g. Goal-Oriented / Transparent / Result-Driven), and a collage of 1 main + 3 small images.
6. Why Choose Us: illustration, 4 benefit items and a row of 3-4 stat tiles.
7. Industries We Serve: grid of industry cards.
8. Our Process: 5 steps (01 to 05) with a step tabs/stepper and a detail panel per step with bullet deliverables.
9. "What We Stand For": 4 pillars arranged around a central logo/image.
10. Testimonials: auto-scrolling, pause-on-hover carousel (real client content only).
11. FAQ: accessible accordion with 6 questions.
12. Marketing Channels / capabilities grid with 4 small highlight stats.
13. Contact section: email and call buttons, location line, "Quick Project Brief" form.
14. Final CTA band: "Ready to turn your brand into a growth machine?" with two buttons.

**Services page**: page hero/banner, full list of all services as detailed cards (image, title, description, bullet features, "Get Quote" button), the Process section, FAQ and the CTA band.

**About Us page**: page hero/banner, company story, mission/vision, values, team or founder block (only if supplied), stats, Why Choose Us and the CTA band.

**Contact page**: page hero/banner, contact cards (phone, email, address, WhatsApp, working hours), full contact form, embedded Google Map of the address, and social links.

Navbar items: **Home, Services, About Us, Contact** (exactly these 4 plus the Get Free Quote button; no Process/Reviews pages).

## 4. DESIGN SYSTEM: WHITE + RED THEME

- Theme: clean, modern, premium, lots of white space.
- Colours (define as CSS variables or Tailwind tokens):
  - `--white: #FFFFFF` (main background)
  - `--bg-soft: #FFF5F5` (alternate section background)
  - `--red-600: #E11D2E` (primary brand red; buttons, accents, highlights)
  - `--red-700: #B91422` (hover/active)
  - `--red-100: #FDE8EA` (tints, badges, icon backgrounds)
  - `--ink: #111827` (headings), `--text: #4B5563` (body), `--border: #E5E7EB`
  - If the client's PNG logo uses a specific red, sample it and use that exact value as the primary.
- No other accent colours. No dark mode needed unless trivial.
- Typography: one display font and one body font from Google Fonts, self-hosted via `next/font` or `@font-face` (suggestion: "Poppins" for headings and "Inter" for body). Fluid type scale with `clamp()`.
- Buttons: red filled primary, white outlined secondary, rounded-full or 12px radius, smooth hover lift and shadow.
- Cards: white, 1px light border, soft shadow, 16-20px radius, hover lift with a red accent.
- Motion: subtle scroll-reveal (fade-up), counter animation, marquee, carousel, accordion. Respect `prefers-reduced-motion`.
- Consistent spacing scale (8px base), max content width 1200-1280px.

## 5. LOGO

- Use the client-supplied PNG logo at `/public/assets/logo.png`.
- Use it in the navbar, footer, favicon (generate 16/32/180/512 sizes) and the Open Graph image.
- Do not stretch or recolour it. Provide a correct `width`/`height` and meaningful `alt` text.

## 6. IMAGES: SOURCE = https://www.karrierxcel.com/

Use the visual assets from https://www.karrierxcel.com/ for every image slot on the site. Assets discovered there (all served from the site root):

- Illustrations: `hero_img.svg`, `hero_pattern.svg`, `circle.svg`, `banner.svg`, `FAQ_img.svg`, `subscribe.svg`, `eclispe.svg`
- Feature art: `features_icon1.svg` to `features_icon3.svg`, `features_bento1.svg` to `features_bento5.svg`
- Milestone art: `courses1.svg`, `courses2.svg`, `courses3.svg`
- Course art: `freelancong 1.svg`, `chatgpt 1.svg`, `pro 1.svg`
- Topic icons: `icons/e-commerce.svg`, `icons/video-editing.svg`, `icons/digital-marketing.svg`, `icons/stock-marketing.svg`, `icons/instagram-marketery.svg`, `icons/sales.svg`
- Photos: `testimonials/image-1.jpeg` to `image-7.jpeg`

Rules:
1. Download each file you use into `/public/assets/images/` and serve it locally. **Never hotlink** to karrierxcel.com (it would break if their site changes and slows the page).
2. Rename files to clean kebab-case (no spaces), optimise them (SVGO for SVG, WebP/AVIF for photos).
3. Map the images to slots sensibly: hero image, service card images, About collage, Why Choose Us illustration, process/benefit icons, FAQ illustration, CTA banner. If there are more slots than assets, reuse assets or use icon-based cards; never use broken or empty image boxes.
4. Every image needs descriptive `alt` text, explicit width/height (no layout shift), `loading="lazy"` below the fold and `priority` on the hero image.
5. Do not use the person photos from `testimonials/` unless the client confirms they have permission to use them.
6. Confirm with the client that they are allowed to reuse these assets. Keep a short `ASSETS.md` listing each image and its origin.

## 7. CONTENT

- All copy is professional, benefit-focused, grammatically correct English (Indian English spelling acceptable), written for [CLIENT BRAND NAME]. Keep it concise.
- Keep all editable content (services, FAQs, process steps, contact info, stats) in one `content` file so the client can update it without touching components.
- Contact details (fill in; never reuse the reference site's):
  - Phone: +919337845485
  - WhatsApp number: +919337845485
  - Email: info.karrierxcel@gmail.com
  - Address: Jagatpur, Cuttack, Odisha Pin- 754021
  - Working ho09:00 AM - 08:00 PMOURS]
  - Social links:
  telegram https://t.me/karrierxcel
  instagram
  facebook
  linkdin  https://www.linkedin.com/company/karrierxcel/
  whatsapp  https://www.whatsapp.com/channel/0029Vb6TJow7T8be9od8I30u

- Services list: [LIST THE CLIENT'S SERVICES, or generate 8-12 relevant services and mark them "confirm with client"].
- Create real, readable Privacy Policy and Terms of Service pages that COPYRIGHT ©2026 KARRIERXCEL.COM ALL RIGHTS RESERVED. Designed & Developed by LUMENXO SOFTWARE PRIVATE LIMITED

## 8. TECH STACK

Use: **Next.js 14+ (App Router) + TypeScript + Tailwind CSS**, deployable on Vercel. (If the client needs a traditional host, tell me and switch to plain HTML5/CSS3/vanilla JS + PHP 8 for the form handler, keeping every requirement below.)

- Components: reusable, typed, in `/components`; pages in `/app`.
- Forms: React Hook Form + Zod validation on the client AND the server.
- Email delivery for the form: server-side API route using Nodemailer (SMTP) or Resend. Credentials only through environment variables.
- Icons: lucide-react (tree-shaken).
- No heavy UI libraries, no jQuery, no unnecessary dependencies.

## 9. FUNCTIONAL REQUIREMENTS (every one must work)

- Fully responsive: 320px, 375px, 768px, 1024px, 1280px, 1536px+. No horizontal scrolling at any width.
- Working mobile menu (opens/closes, locks body scroll, closes on route change and Esc, traps focus).
- Sticky navbar with active-link highlighting and shadow on scroll.
- Quote modal and contact form: client + server validation, loading state, success and error messages, disabled button while submitting, form reset on success, Indian mobile number validation (10 digits, starts 6-9).
- "Send via WhatsApp" builds a `https://wa.me/9337845485?text=` link with URL-encoded form data.
- Animated counters, marquee, testimonial carousel, FAQ accordion, process stepper: smooth, keyboard accessible, no jank.
- Smooth scrolling to anchors with correct offset for the sticky header.
- Custom 404 page and error boundary page.
- `sitemap.xml`, `robots.txt`, canonical URLs, Open Graph/Twitter tags, JSON-LD (Organization + LocalBusiness), unique `<title>` and meta description per page.

## 10. SECURITY REQUIREMENTS (treat as mandatory)

Implement and then verify each item:

1. **HTTPS only** with HSTS (`max-age=63072000; includeSubDomains; preload`).
2. **Security headers** via `next.config` / middleware:
   - `Content-Security-Policy` (strict; no `unsafe-eval`; allow only required origins such as the map embed and analytics; use nonces where needed)
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY` (or `frame-ancestors 'none'` in CSP)
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy` disabling camera, microphone, geolocation, etc.
   - `Cross-Origin-Opener-Policy: same-origin`
   - Remove the `X-Powered-By` header.
3. **Form/API protection**:
   - Server-side Zod validation, type, length and format checks; reject unexpected fields
   - Sanitize and escape all output; never use `dangerouslySetInnerHTML` with user data
   - Honeypot field + Cloudflare Turnstile or Google reCAPTCHA v3
   - Rate limiting per IP (e.g. 5 requests per 10 minutes), returning 429
   - CSRF protection (same-origin check + token or SameSite cookies)
   - Prevent email header injection (strip CR/LF from name, subject and email)
   - Only POST allowed on the API route, JSON content-type enforced, body size limit
   - Generic error messages to the client; detailed errors only in server logs
4. **Secrets**: no keys in the repo or client bundle. Use `.env.local`, provide `.env.example`, and prefix only truly public values with `NEXT_PUBLIC_`.
5. **Links**: all `target="_blank"` links have `rel="noopener noreferrer"`. No `javascript:` URLs.
6. **Dependencies**: run `npm audit`, fix all high/critical issues, pin versions, commit the lockfile, remove unused packages. Any third-party script gets Subresource Integrity where possible.
7. **No sensitive data exposure**: no source maps in production, no stack traces shown to users, no directory listing.
8. **Privacy**: no tracking script loaded before consent; cookie notice only if analytics are used.
9. **Hosting hardening notes**: provide a short `SECURITY.md` covering HTTPS redirect, DNS (SPF/DKIM/DMARC for the contact email domain), backups and update routine.

## 11. PERFORMANCE, SEO AND ACCESSIBILITY

- Target Lighthouse scores of **90+** in Performance, Accessibility, Best Practices and SEO on mobile.
- Core Web Vitals: LCP under 2.5s, CLS under 0.1, INP under 200ms.
- Use `next/image`, font optimisation, code splitting, and no render-blocking resources. Total JS per page kept lean.
- Accessibility (WCAG 2.1 AA): semantic landmarks, one H1 per page and logical heading order, visible focus rings, a skip-to-content link, label for every input, `aria-expanded`/`aria-controls` on accordion and menu, colour contrast at least 4.5:1 (check white text on red), keyboard operable everywhere, reduced-motion support.

## 12. QUALITY GATES (do all of these before saying "done")

1. `npm run lint`, `npm run typecheck` and `npm run build` all pass with **zero errors and zero warnings**.
2. No console errors or warnings in the browser on any page, at any viewport.
3. Click-test every link, button, form, modal, accordion, carousel and menu. No dead links (`href="#"` is not allowed except for modal triggers with proper handlers), no 404s, no missing images.
4. Test forms with valid, invalid, empty, very long, script-injection (`<script>alert(1)</script>`), SQL-injection-style and CRLF-injection input. All must be handled safely.
5. Test in Chrome, Firefox, Safari (WebKit) and Edge, and on real or emulated Android and iPhone viewports.
6. Run Lighthouse, axe DevTools (accessibility) and a header check (securityheaders.com or equivalent). Fix everything flagged.
7. Add a few automated tests (Playwright for the main flows: navigation, quote form success and failure; Vitest for validation).
8. Final self-review pass: re-read all code for bugs, unused code, duplicated code and security holes, then fix them.

## 13. DELIVERABLES

1. Complete project source with a clean folder structure.
2. `README.md`: install, run, build, environment variables, how to edit content, how to deploy.
3. `.env.example`, `SECURITY.md`, `ASSETS.md`.
4. A short **test report**: what was tested, results, Lighthouse scores and the security checklist with pass/fail for each item.
5. A list of anything that needs client input (contact details, real testimonials, image permissions, legal text review).

## 14. WORKING METHOD

1. Start by listing your plan and any assumptions. Ask me only the questions you truly cannot resolve yourself.
2. Build in stages: project setup and design tokens, shared components (navbar, footer, buttons, modal), Home, Services, About Us, Contact, security, tests, and final QA.
3. After each stage, run the build and fix errors before moving on.
4. Never say a feature works unless you have actually run and verified it. If something cannot be done, say so plainly and propose an alternative.
5. Finish with a concise summary of what was built and how it was verified.

Use all connected mcp tools during building the project