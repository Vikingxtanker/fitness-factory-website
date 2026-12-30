# Phase 2 Report — Reference Template Reproduction

**Project:** Fitness Factory Website (Sangvi, Pune)
**Target:** `gym website/`
**Reference:** `gym website/reference-template/`
**Date:** 2026-12-30

## Objective
Restore the reference template faithfully in the target project, preserving all layout, animations, CSS, assets, and component structure.

## Actions Taken

### Files Copied from Reference Template (byte-for-byte)

| Category | Files |
|----------|-------|
| App layer | `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/icon.svg` |
| Components | `components/Motion.tsx` |
| Section components (13) | `components/sections/Nav.tsx`, `Opening.tsx`, `Method.tsx`, `Disciplines.tsx`, `Coaches.tsx`, `Lab.tsx`, `Week.tsx`, `Stories.tsx`, `Recovery.tsx`, `Membership.tsx`, `Faq.tsx`, `Contact.tsx`, `Footer.tsx` |
| UI components | `components/ui/ContactForm.tsx`, `components/ui/PausedStage.tsx` |
| Motion kit | `lib/motion/kit.js`, `lib/motion/scenes.js` |
| Styles (tokens) | `styles/tokens.css`, `styles/tailwind-theme.css`, `styles/base.css`, `styles/system.css`, `styles/layout.css`, `styles/motion.css`, `styles/fonts.css`, `styles/layers.css` |
| Section CSS (13) | `styles/sections/navigation.css`, `opening.css`, `method.css`, `disciplines.css`, `coaches.css`, `lab.css`, `week.css`, `stories.css`, `recovery.css`, `membership.css`, `faq.css`, `contact.css`, `footer.css` |
| Scene CSS (7) | `styles/scenes/opening.css`, `method.css`, `disciplines.css`, `lab.css`, `week.css`, `recovery.css`, `faq.css`, `contact.css` |
| Config | `next.config.mjs`, `tsconfig.json`, `postcss.config.mjs` |
| Types | `types/global.d.ts` |

### Files NOT Copied (target-specific)
- `package-lock.json` — target already has its own
- `AGENTS.md` — target has its own (auto-modified by Next.js dev server)
- `README.md`, `CREDITS.md`, `LICENSE` — target has its own

## Design System Preserved

### Color Tokens (unchanged)
| Token | Value | Role |
|-------|-------|------|
| `--color-1` | `#ffffff` | White slides |
| `--color-2` | `#0b1019` | Text and dark buttons |
| `--color-3` | `#1a2333` | Navy slides |
| `--color-4` | `#dbe4ec` | Misty page background |
| `--color-5` | `#9db1c4` | Blue-grey mist, rules, rings |
| `--color-6` | `#536477` | Slate secondary text |
| `--color-7` | `#2f54e0` | Cobalt blue for focus rings |
| `--color-8` | `#edf2f6` | Pale panels and fields |

### Animation Implementations Preserved
- **`rise`**: Staggered reveal with `translate: 0px 32px` → `0px 0px`, opacity 0 → 1, 0.8s duration, 0.09s stagger delay
- **`streak`**: Text sweep animation with skew, 1s duration, custom cubic-bezier timing function
- **`focus`**: Scale 1.14 → 1 with blur 14px → 0, 1.2s duration
- **`orbit`**: View-timeline-based rotation, -24deg → 24deg, linear
- **Scene scripts**: disciplines grid measurement, week scrub with skew parallax, faq ball travel, contact line width measurement
- **Smooth wheel scrolling**: Custom ease with `Math.exp(-5.3 * ...)` damping
- **`data-8b-items` numbering**: `--i` and `--n` CSS variables on items
- **`data-8b-enter` reveal triggers**: IntersectionObserver-based `is-in` class addition
- **`PausedStage`**: IntersectionObserver that pauses animations off-screen
- **`data-8b-live` gate**: Motion only enabled when CSS scroll-driven animations supported and no reduced motion preference

### Component Structure Preserved
All 13 sections retain their original:
- `id` attributes (`#opening`, `#method`, `#disciplines`, `#coaches`, `#lab`, `#week`, `#stories`, `#recovery`, `#membership`, `#faq`, `#contact`)
- `data-8b-section` attributes
- `data-8b-motion` attributes
- `data-8b-items` attributes
- `data-8b-enter` attributes
- `data-8b-split` attributes (where applicable)
- Class names (BEM-like: `.op-*`, `.mt-*`, `.ds-*`, `.co-*`, `.lb-*`, `.wk-*`, `.st-*`, `.rc-*`, `.mb-*`, `.fq-*`, `.ct-*`, `.ft-*`, `.nav-*`, `.menu-*`)
- Container widths (`min(100%, 1180px)`, `min(100%, 1120px)`, `min(100%, 1080px)`, `min(100%, 1040px)`)
- Grid layouts and responsive breakpoints (`max-width: 860px`, `max-width: 767px`, `max-width: 1100px`, `max-width: 900px`)
- Hover interactions (button streak label, link streak underline, icon button scale)
- Focus styles (2px solid cobalt blue outline)

### Assets Reused
- **25 Unsplash photos** — same URLs, dimensions, alt text
- **SVG icons** — inline SVGs for nav menu, close, orbit rings, lab ring, disciplines mark, week progress
- **Geist font** — same `@font-face` declarations from Google Fonts
- **app/icon.svg** — SVG favicon (64x64, rounded rect, centered letter)

## Build Verification

```
npm run build
✓ Compiled successfully
✓ TypeScript check passed
✓ Static pages generated (4 routes)
✓ Output written to out/
```

No TypeScript errors, no build errors.

---
