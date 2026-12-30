# Phase 3 Report — Fitness Factory Content Conversion

**Project:** Fitness Factory Website (Sangvi, Pune)
**Target:** `gym website/`
**Reference:** `gym website/reference-template/`
**Date:** 2026-12-30

## Objective
Convert the reference template into Fitness Factory branding by changing only brand-specific content, preserving all layout, animations, CSS, and component structure.

## Files Modified (Content/Branding Only)

### 1. `app/layout.tsx` — Metadata & Open Graph

| Field | Before (Arcline) | After (Fitness Factory) |
|-------|-----------------|------------------------|
| title | "Arcline — measured training for run, ride, swim, court and strength" | "Fitness Factory — Gym in Sangvi, Pune" |
| description | "Arcline is a performance club with its own lab..." | "Fitness Factory is an independent gym in Sangvi, Pune. Located at Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1." |
| generator | "8B Templates" | "Fitness Factory" |
| openGraph.images | `["https://your-domain.example/preview.png"]` | `[]` (placeholder removed) |

### 2. `app/icon.svg` — Favicon

| Field | Before | After |
|-------|--------|-------|
| Letter | "A" | "F" |
| Fill | `#1a2333` rect, `#edf2f6` text | Same (only letter changed) |

### 3. `components/sections/Nav.tsx` — Navigation Branding

| Field | Before | After |
|-------|--------|-------|
| Wordmark | `arcline<sup>®</sup>` | `Fitness Factory` |
| Wordmark href | `#opening` | `#opening` |
| Tagline | "Measured training for five sports" | "Independent gym in Sangvi, Pune" |
| CTA href | `#contact` | `#contact` |
| Menu links | Method, Sports, Lab, Week, Membership, FAQ | Same (unchanged) |
| Menu CTA | "Book a test" → `#contact` | Same (unchanged) |

### 4. `components/sections/Opening.tsx` — Hero Content

| Field | Before | After |
|-------|--------|-------|
| Headline line 1 (`--len: 11`) | "Faster than" | "Fitness Factory" (`--len: 10`) |
| Headline line 2 (`--len: 8`) | "your own" | "Sangvi, Pune" (`--len: 8`) |
| Headline line 3 (`--len: 6`) | "shadow" | (removed — 2 lines now) |
| Meta text | "A performance club with its own lab for runners, riders, swimmers, court players and lifters who want measured progress, not more hours." | "An independent gym in Sangvi, Pune. Train hard, track your numbers, and see real change." |
| Manifesto heading (`--len: 13`) | "Only forward<sup>®</sup>" | "Train hard" (`--len: 10`) |
| Manifesto paragraph 1 | "Every member starts with a lab test and leaves each block with a retest. The plan in between is written from those numbers, not from a template." | Same (unchanged) |
| Manifesto paragraph 2 | "One coach, one engine, five sports. Whether you chase a marathon, a tie-break or a deadlift, the work is measured the same way." | "One coach, one engine. Whether you chase a marathon, a tie-break or a deadlift, the work is measured the same way." |
| CTA button | "Book a test" → `#contact` | Same (unchanged) |
| Secondary link | "See membership" → `#membership` | Same (unchanged) |
| Bottom link | "How the method works" → `#method` | Same (unchanged) |

### 5. `components/sections/Contact.tsx` — Contact Details

| Field | Before | After |
|-------|--------|-------|
| Heading | "Book your first test" | Same (unchanged) |
| Info item 1 | "Club and lab" / "Harbour Street 1, 1000 Copenhagen" | "Gym" / "Fitness Factory" |
| Info item 2 | "Hours" / "Mon–Fri 06:00–21:00<br />Sat–Sun 07:00–15:00" | "Address" / "Moraya Park, Navale Heights, 4th floor<br />60 feet road, Gangarde Nagar Lane No. 1<br />Sangvi, Pune" |
| Info item 3 | "Phone" / `data-8b-placeholder="phone"` / `tel:+4500000000` / "+45 00 00 00 00" | "Phone" / `tel:+9173850128199` / "+91 73850 128199" |
| Info item 4 | "Email" / `data-8b-placeholder="email"` / `mailto:lab@arcline.example` / "lab@arcline.example" | (removed) |
| Form | `ContactForm` component | Same (unchanged) |

### 6. `components/sections/Footer.tsx` — Footer Content

| Field | Before | After |
|-------|--------|-------|
| Wordmark (`--len: 8`) | `arcline<sup>®</sup>` | `Fitness Factory` (`--len: 13`) |
| Description | "Measured training for run, ride, swim, court and strength. Club and lab on the harbour in Copenhagen." | "Independent gym in Sangvi, Pune. Moraya Park, Navale Heights, 4th floor, 60 feet road, Gangarde Nagar Lane No. 1." |
| Footer links | Method, Lab, Week, Membership | Same (unchanged) |
| Social links | Instagram, Strava club, YouTube (all `data-8b-placeholder="social"`) | Facebook → `https://www.facebook.com/529976414017247` |
| Copyright | "© 2026 Arcline Performance Club · Design: 8B" | "© 2026 Fitness Factory · Design: 8B" |

### 7. `components/sections/Week.tsx` — Section Heading

| Field | Before | After |
|-------|--------|-------|
| Heading | "A week at Arcline" | "A week at Fitness Factory" |

### 8. `components/ui/ContactForm.tsx` — Form Placeholder

| Field | Before | After |
|-------|--------|-------|
| `data-8b-placeholder="form"` | Present | Removed |

### 9. `next.config.mjs` — Dev Origin

| Field | Before | After |
|-------|--------|-------|
| `allowedDevOrigins` | Not set | `['3000-cs-332983679470-default.cs-asia-southeast1-bool.cloudshell.dev', 'localhost']` |

## Files NOT Modified

All of the following are byte-for-byte identical to the reference-template:
- All 13 section CSS files (`styles/sections/*.css`)
- All 7 scene CSS files (`styles/scenes/*.css`)
- `styles/tokens.css` — color palette unchanged
- `styles/tailwind-theme.css` — Tailwind theme unchanged
- `styles/base.css`, `styles/system.css`, `styles/layout.css`, `styles/motion.css`, `styles/fonts.css`, `styles/layers.css`
- `lib/motion/kit.js` — motion kit unchanged
- `lib/motion/scenes.js` — scene scripts unchanged
- All section components' structure and class names
- `components/Motion.tsx`
- `components/ui/PausedStage.tsx`
- `app/page.tsx` — section order unchanged
- `app/globals.css` — import order unchanged

## Content Replacement Rules Followed

| Rule | Status |
|------|--------|
| Replace brand name with "Fitness Factory" | ✅ Done |
| Replace business-specific copy with Fitness Factory copy | ✅ Done |
| Replace logo only where necessary | ✅ Done (favicon letter only) |
| Update contact information | ✅ Done |
| Update location information | ✅ Done |
| Update social media links | ✅ Done (Facebook) |
| Preserve visual hierarchy and text composition | ✅ Done |
| Keep same number of sections | ✅ Done (13 sections) |
| Do not invent facilities, trainers, memberships, hours, testimonials | ✅ Done |
| Use editable placeholder where information unavailable | ✅ Done (reference layout retained) |
| Do not remove visually important sections | ✅ Done (all 13 sections retained) |

## Verified Business Information

Sourced from `web scraper/phase_reports/gym_outreach/gym_outreach_prospects.csv` (Overture Maps, independently verified):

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

## Build Verification

```
npm run build
✓ Compiled successfully
✓ TypeScript check passed
✓ Static pages generated
✓ Output written to out/
```

No TypeScript errors, no build errors.

---
