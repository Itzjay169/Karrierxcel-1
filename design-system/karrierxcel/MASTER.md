# Design System Master File — KarrierXcel

> **LOGIC:** Generated with `.claude/skills/ui-ux-pro-max/scripts/search.py --design-system --persist -p "KarrierXcel"` (`Motion-Driven` style) and tailored with approved client palette, white-based editorial theme, and Webifyy-inspired 3D interactive layout rules.

---

**Project:** KarrierXcel  
**Updated:** 2026-11-28  
**Category:** Digital Marketing Agency & Growth Platform  

---

## Global Design Tokens & Color Palette (White-Based, Muted Crimson + Deep Navy)

| Role | Token | Hex | Contrast / Usage Rule |
|---|---|---|---|
| **Primary (Deep Crimson, muted)** | `--brand-red` / `--red-600` | `#B3263A` | Primary CTAs, active tabs, accent underlines, small icon fills (`6.45:1` with white). **Max 15–20% of viewport.** |
| **Primary Hover** | `--red-700` | `#8F1D2E` | Hover fill & high-contrast crimson text on light (`8.81:1` on white). |
| **Primary Soft Tint** | `--red-100` | `#FBEDEF` | Badge/icon circle background with `#8F1D2E` text (`7.75:1`). |
| **Secondary (Deep Navy)** | `--navy` | `#14213D` | Footer, high-impact CTA bands, structural highlights (`15.97:1` with white). |
| **Secondary Lighter** | `--navy-light` | `#243B6B` | Navy gradient stop & subtle hover fills. |
| **Secondary Tint** | `--navy-100` | `#EAF0FB` | Chip/icon backgrounds paired with `#14213D` text. |
| **Accent (Warm Gold)** | `--gold` / `--gold-text` | `#C9A227` / `#7D620E` | Decorative icons, rings, dark-surface highlights (`6.60:1` on Navy). Use `#7D620E` on `#FBF5E0` (`5.31:1`) for light text. |
| **Support (Teal)** | `--teal` / `--teal-text` | `#1F8A8A` / `#166B6B` | Success states, checkmarks, progress rings (`6.27:1` text on white with `--teal-text`). |
| **Surface: White** | `--white` | `#FFFFFF` | Base page background & card surfaces. |
| **Surface: Ivory** | `--ivory` / `--bg-soft` | `#FAF8F5` | Alternating soft warm section background. |
| **Surface: Cool Grey** | `--cool-grey` | `#F3F5F9` | Alternating cool neutral section background. |
| **Border** | `--border` | `#E4E7EC` | Crisp 1px card and divider borders. |
| **Heading Ink** | `--ink` | `#0F172A` | Headings & primary labels (`17.85:1` on white). |
| **Body Text** | `--text` | `#475467` | Paragraphs & muted copy (`7.69:1` on white). |

### Anti-Red-Flood Rules
- Never render full-red (`#ED1C24` or `#B3263A`) full-width sections or banners.
- Alternate light surfaces cleanly (`White #FFFFFF` → `Ivory #FAF8F5` → `Cool Grey #F3F5F9`).
- Use Deep Navy (`#14213D` → `#243B6B`) gradients for Footer and high-impact CTA bands.

---

## Typography (`next/font/google` — Zero External Requests)

- **Display / Headings:** `Poppins` (`--font-poppins`), fluid `clamp()` headings (`.heading-hero`, `.heading-section`, `.heading-sub`).
- **Body / UI:** `Inter` (`--font-inter`), `>= 16px` readable body scale, `line-height: 1.5–1.7`.

---

## Style Guidelines: Motion-Driven + 3D Interactive Architecture

- **Libraries:** `motion` (`LazyMotion` + `domAnimation` + `MotionConfig reducedMotion="user"`), hardware-accelerated CSS 3D `perspective` + `transform-style: preserve-3d`.
- **Global Interaction Patterns:**
  - Top scroll progress bar (Crimson → Gold → Navy gradient).
  - Transparent-at-top sticky navbar transitioning to crisp white glass with scroll-down hide / scroll-up reveal + animated active-link underline (`layoutId`).
  - Desktop fine-pointer subtle custom cursor ring (`pointer: fine` only).
  - Floating WhatsApp pulse ring + non-overlapping Back-to-Top button.
- **3D & Webifyy-Inspired Elements:**
  - 3D perspective Hero centerpiece with mouse-reactive tilted frame, elevated `translateZ` floating metric chips, and geometric depth layers.
  - 3D interactive Service & Category cards with cursor spotlight, `1.05` image zoom inside `aspect-[4/3] overflow-hidden`, 3D popped icon badge, sliding arrow, and expanding crimson accent bar.
  - 3D organic blob portrait frame in Why Choose Us with orbiting stat tiles.
  - Bento spotlight grid, scroll-drawn 5-step process connector, interactive touch/keyboard testimonials carousel, height-animated FAQ accordion, and animated gradient CTA bands with shimmer CTA button.
- **Touch & Reduced Motion Rules:**
  - Wrap hover-only effects inside `@media (hover: hover)` and provide `:active` scale press feedback for touch devices.
  - Enforce `cursor: pointer` on all interactive buttons, tabs, cards, and links.
  - Under `prefers-reduced-motion: reduce`: disable parallax, tilt, marquee, floating blobs, cursor follower, and complex entrances; allow simple instant state transitions.

---

## Pre-Delivery Checklist (Mandatory)

- [x] No emojis used as UI icons (Lucide SVG icons + custom SVGs only)
- [x] `cursor-pointer` on all clickable elements
- [x] Smooth transitions (`150–300ms` UI feedback, `200–700ms` entrances)
- [x] Every text/background pair meets WCAG 2.1 AA (`>= 4.5:1` normal, `>= 3:1` large)
- [x] Visible `:focus-visible` focus rings; full keyboard navigation
- [x] `prefers-reduced-motion` respected globally & in `MotionConfig`
- [x] Verified at `320`, `375`, `768`, `1024`, `1280`, `1440`, `1920`px with zero horizontal scroll
- [x] Touch targets `>= 44×44px` on mobile
- [x] `npm run check:images`, `typecheck`, `lint`, `test`, `build` & Lighthouse mobile audited
