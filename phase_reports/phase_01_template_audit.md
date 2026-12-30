# Phase 1 Report — Template Audit & Reference Inspection

**Project:** Fitness Factory Website (Sangvi, Pune)
**Target:** `gym website/`
**Reference:** `gym website/reference-template/`
**Date:** 2026-12-30

## Objective
Audit the existing Next.js fitness template and inspect the reference-template directory as the authoritative design source before making any changes.

## Reference Template Architecture

### Stack
| Component | Version |
|-----------|---------|
| Next.js | 16.5.1 (Turbopack) |
| React | 19.3.1 |
| TypeScript | 5.9.0 |
| Tailwind CSS | v4.3.5 |
| Output | Static export (`out/`) |
| Package manager | npm |

### Directory Structure (reference-template)
```
reference-template/
├── app/
│   ├── layout.tsx        # Root layout, metadata, motion gate script
│   ├── page.tsx          # Single page with 13 sections
│   ├── globals.css       # CSS import order (cascade)
│   └── icon.svg          # Favicon
├── components/
│   ├── Motion.tsx        # Starts motion kit + scenes after hydration
│   ├── sections/         # 13 section components
│   └── ui/               # ContactForm, PausedStage
├── lib/
│   └── motion/
│       ├── kit.js        # Motion kit: numbering, reveals, smooth scroll
│       └── scenes.js     # Scene scripts: disciplines, week, faq, contact
├── styles/
│   ├── tokens.css        # CSS custom properties (colors, fonts, spacing)
│   ├── tailwind-theme.css# Tailwind theme names mapped to tokens
│   ├── base.css          # Base resets, typography, background gradients
│   ├── system.css        # UI components: buttons, links, fields, badges
│   ├── layout.css        # Layout utilities
│   ├── motion.css        # Scroll-driven animation keyframes
│   ├── sections/         # Per-section layout CSS
│   └── scenes/           # Per-section scroll animation CSS
├── types/
│   └── global.d.ts
├── next.config.mjs       # output: 'export'
├── tsconfig.json
└── package.json
```

### Section Order (reference-template page.tsx)
1. Nav — fixed header with scroll-hide, phone menu overlay
2. Opening — sticky hero cover with stepped headline + manifesto slide
3. Method — 3-step process beside big heading with chip insets
4. Disciplines — tiled collage with CSS grid areas
5. Coaches — 4 portraits with orbit rings
6. Lab — circular lens with radial measure notes
7. Week — horizontal scrollable schedule with skew parallax
8. Stories — testimonials with focused portrait chips
9. Recovery — stepped heading + services list + sky/sea window
10. Membership — 3 pricing plans with orbit ring
11. Faq — native `<details>` with rolling ball rail
12. Contact — info grid + booking form
13. Footer — wordmark, links, contact, social, copyright

### Animation System
- **CSS scroll-driven animations** (`animation-timeline: view()`)
- **Motion patterns:** `rise`, `streak`, `focus`, `orbit`
- **Motion kit:** `lib/motion/kit.js` — numbering `[data-8b-items]`, reveals `[data-8b-motion]`, smooth wheel scrolling
- **Scene scripts:** `lib/motion/scenes.js` — per-section measurements (disciplines grid, week scrub, faq ball, contact line)
- **Reduced motion support:** Static finished layout when `prefers-reduced-motion` is set

### Styling System
- **Tokens:** `styles/tokens.css` — `--color-1` through `--color-8`, `--font-1`, `--radius-1`, `--shadow-1`, `--shadow-2`, `--space-1` through `--space-3`
- **Tailwind v4:** Theme names (`surface`, `primary`, `navy`, `neutral`, `mist`, `secondary`, `tertiary`, `panel`) mapped to tokens
- **No Preflight reset:** Browser defaults preserved for link underlines, heading sizes, button padding
- **CSS layers:** `template.tokens` → `template.base` → `template.atoms` → `template.layout` → `template.sections` → `template.scenes`

### UI Component Classes
- Buttons: `.m-btn`, `.m-btn-2` (with `.m-btn__label`)
- Links: `.m-link` (with underline streak animation)
- Icon buttons: `.m-iconbtn`
- Form fields: `.m-field` (with `.m-field__label`)
- Badges/tags: `.m-badge`, `.m-chip`
- Slides: `.m-slide`, `.m-slide-2`, `.m-slide-3`
- Orbs/spheres: `.m-orb`
- Chips: `.m-chip`

---

## Findings from Previous (Incorrect) Implementation

The previous implementation **incorrectly replaced the entire design** with custom sections (Hero, About, Facilities, Programs, MembershipEnquiry, Location) and a dark color palette. This violated the requirement to reproduce the reference-template faithfully.

### Issues Identified
1. **Wrong color palette:** Changed from template's `#ffffff/#0b1019/#1a2333/#dbe4ec/#9db1c4/#536477/#2f54e0/#edf2f6` to dark `#0a0a0a/#2f54e0` theme
2. **Wrong sections:** Replaced Opening/Method/Disciplines/Coaches/Lab/Week/Stories/Recovery/Membership/Faq/Contact with generic Hero/About/Facilities/Programs/MembershipEnquiry/Location/Contact
3. **Wrong CSS:** Replaced all section CSS with new generic card-based layouts
4. **Lost animations:** Custom sections did not use the reference animation system
5. **Lost assets:** Reference Unsplash images replaced with different stock photos

---

## Corrective Action Plan

1. **Restore** all reference-template files to the target project (byte-for-byte copy of CSS, components, layout, animations, assets)
2. **Change only branding/content:**
   - `app/layout.tsx` — title, description, generator, Open Graph
   - `app/icon.svg` — favicon letter "A" → "F"
   - `components/sections/Nav.tsx` — wordmark "arcline®" → "Fitness Factory", tagline
   - `components/sections/Opening.tsx` — headline, manifesto text
   - `components/sections/Contact.tsx` — address, phone, email
   - `components/sections/Footer.tsx` — wordmark, description, social links, copyright
   - `components/sections/Week.tsx` — "A week at Arcline" → "A week at Fitness Factory"
   - `components/ui/ContactForm.tsx` — remove `data-8b-placeholder="form"`
   - `next.config.mjs` — add `allowedDevOrigins`
3. **Preserve everything else:** All CSS, all component structure, all animations, all assets, all motion kit code
4. **Verify:** Build passes, TypeScript clean, visual comparison with reference

---

## Business Information (from Research)

Verified from Overture Maps records in `web scraper/phase_reports/gym_outreach/gym_outreach_prospects.csv`:

| Field | Verified Value |
|-------|---------------|
| Business name | Fitness Factory |
| Locality | Sangvi, Pune |
| Address | Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1, Pune |
| Phone | +91 73850 128199 |
| Category | Gyms |
| Facebook | https://www.facebook.com/529976414017247 |
| Independent/Franchise | Independent |
| Verification | Independently verified (Overture) |

### Information Requiring Owner Confirmation
- Opening hours
- Membership prices and plan terms
- Trainers, certifications, roles
- Specific facilities and equipment
- Specific services and programs
- Actual gym photographs (currently Unsplash placeholders)
- Testimonials/reviews

---
