# Design System Master File — KarrierXcel

> **LOGIC:** Generated with `.claude/skills/ui-ux-pro-max/scripts/search.py --design-system --persist -p "KarrierXcel"` (`Motion-Driven` style) and refined with approved Red + Emerald Green theme tokens, white-based surfaces, Image H Hero, Image A Industries Bento, Marketing Channels 3D Hub + Particles, and Image B About Collage.

---

**Project:** KarrierXcel  
**Updated:** 2026-11-28  
**Category:** Digital Marketing Agency & Growth Platform  

---

## Global Design Tokens & Color Palette (White-Based · Red + Emerald Green)

| Role | Token | Hex | Contrast / Usage Rule |
|---|---|---|---|
| **Primary (Deep Crimson)** | `--brand-red` / `--red-600` | `#B3263A` | Primary CTAs, highlighted hero phrase, brush underline, active tabs (`5.89:1` with white). Never touches bright green directly without white space. |
| **Primary Light** | `--red-500` | `#D6455A` | Gradient stop on crimson pill CTA & subtle accents. |
| **Primary Hover** | `--red-700` | `#8F1D2E` | Hover fill & high-contrast crimson text on light (`8.4:1` on white). |
| **Primary Tint** | `--red-100` | `#FBEDEF` | Badge/radial glow background with `#8F1D2E` text (`7.4:1`). |
| **Secondary (Deep Emerald)** | `--green-700` / `--navy` | `#0B5A41` | Footer, CTA bands, secondary buttons, pill badges, stat icon discs (`8.2:1` with white). |
| **Secondary Mid** | `--green-600` | `#12805C` | Accent borders, checkmarks, channel rings, gradient stop (`4.9:1` with white). |
| **Secondary Light** | `--green-500` | `#2FAE84` | Decorative highlights & smoke gradients. |
| **Secondary Tint** | `--green-100` / `--navy-100` | `#E5F6EE` | Chip/icon backgrounds paired with `#0B5A41` text (`7.1:1`). |
| **Accent (Warm Gold)** | `--gold` / `--gold-text` | `#C9A227` / `#7D620E` | Tiny sparkles, rocket flame accents, dark-surface badges. |
| **Surface: White** | `--white` | `#FFFFFF` | Base page background & card surfaces. |
| **Surface: Ivory** | `--ivory` / `--bg-soft` | `#FAF8F5` | Alternating soft warm section background. |
| **Surface: Cool Grey** | `--cool-grey` | `#F3F5F9` | Alternating cool neutral section background. |
| **Border** | `--border` | `#E4E7EC` | Crisp card & stats-bar hairline borders. |
| **Heading Ink** | `--ink` | `#0F172A` | Headings & primary labels (`17.85:1` on white). |
| **Body Text** | `--text` | `#475467` | Paragraphs & muted copy (`7.69:1` on white). |

### Pastel Tints (Industries Bento Grid Only — Verified WCAG AA >= 4.5:1)
Each industry card pairs a soft top-left-to-bottom-right pastel gradient (`-50 → #FFFFFF → -100`) with a dark saturated accent heading and `#0F172A`/85% body ink (`>= 7:1` contrast).

---

## Pre-Delivery Checklist (Mandatory)

- [x] No emojis used as UI icons (Lucide SVG icons + bespoke SVGs only)
- [x] `cursor-pointer` on all clickable elements
- [x] Smooth transitions (`150–300ms` UI feedback, `200–850ms` entrances)
- [x] Every text/background pair meets WCAG 2.1 AA (`>= 4.5:1` normal, `>= 3:1` large)
- [x] Visible `:focus-visible` focus rings; full keyboard navigation
- [x] `prefers-reduced-motion` disables particles, floating, parallax, plane travel, tilt, WebGL & Ken Burns
- [x] Verified at `320`, `360`, `375`, `414`, `768`, `1024`, `1280`, `1440`, `1920`px with zero horizontal scroll
- [x] Touch targets `>= 44×44px` on mobile
- [x] Deprecated team entry removed; only `Sushil Nayak` (`Founder & CEO`) & `Suvrajyoti Sahoo` (`Co-Founder`) in `src/data/team.ts` & JSON-LD
- [x] `npm run check:images`, `typecheck`, `lint`, `test`, `build` & E2E Chromium Playwright audited
