## Paul & Timothy Center — Illuminated Archive Landing Page

Build the selected "Illuminated Archive" direction as the home route (`src/routes/index.tsx`), decomposed into focused components with real scroll-driven motion and generated imagery.

### Design tokens (src/styles.css)
Add to `:root` and register in `@theme inline`:
- `--parchment: oklch(0.985 0.012 85)` (#fdfcf6 warm off-white)
- `--ink: oklch(0.22 0 0)` (#1c1c1c)
- `--burgundy: oklch(0.42 0.16 27)` (#8b1d1d)
- `--gold: oklch(0.72 0.10 80)` (#c5a059)
- Fonts: Cormorant Garamond (display, italic 600), Inter (sans), JetBrains Mono (mono) — loaded via `<link>` tags in `__root.tsx` head.
- Keyframes: `ink-bleed`, `scroll-open`, `fade-up` as utilities.

### Route & sections
Single page route `/`. Components in `src/components/landing/`:

1. **SiteNav** — sticky parchment/80 backdrop-blur, Word-Life Foundation eyebrow + "Paul & Timothy Center" wordmark, nav links + ink CTA pill.
2. **Hero** — "Passing the Torch / Through the Ages" display headline; framed founder video player (3-min) with gold play ring and "Open the Scroll" caption ribbon. Use `<video>` with poster image; play button toggles playback. Scroll-open clip-path animation on mount.
3. **PaulTimothyDialogue** — full-bleed split with vertical divider. Left: parchment side "01 — THE MENTOR / The Way of Paul" + 2 Tim 2:2 quote + portrait. Right: ink side "02 — THE DISCIPLE / The Heart of Timothy" + complementary verse + portrait. Add a subtle scroll-linked horizontal letter-pair motif (an animated gold line connecting the two portraits as the section enters view) to creatively tie the two people together.
4. **VisionMission** — 3-col grid with mandate eyebrow on left, Vision + Mission stanzas on right, large light serif.
5. **LocationsAtlas** — ink background, "Training Grounds" headline + global network caption, 4-tile grid (London, Los Angeles, Nairobi, Singapore) with lat coordinates and venue names; hover burgundy wash.
6. **CertificatesShowcase** — "Recognition of Merit / The Imprimatur of Completion"; 3 tilt-on-hover certificate cards (Biblical Exegesis, Mentor Leadership, Church Planting) with WLF seal medallions.
7. **AssessmentForm** — section with the assessment intake (name, email, life stage select, current scripture engagement textarea, submit). Styled as parchment card with burgundy submit. Client-side validation only; on submit show a confirmation state ("We'll be in touch").
8. **References** — small editorial strip with Torchbearers Int., RightNow Media+, plus 2 quote-style endorsements.
9. **Footer** — CTA "Begin your journey today." linking to assessment, contact column, heritage column, Word-Life Foundation parent attribution.

### Motion
- Intersection-observer hook `useInView` to add `animate-ink` / `fade-up` classes when sections enter viewport.
- Hero headline staggered ink-bleed on mount.
- Paul↔Timothy: gold connector line grows (scaleX) on scroll-in.
- Certificate cards: `-translate-y-2` + subtle rotate on hover.
- Locations tiles: italic + burgundy wash on hover.
- Respect `prefers-reduced-motion`.

### Imagery (generated via imagegen, saved to src/assets/)
- `founder-video-poster.jpg` — warm-lit founder in library, cinematic.
- `paul-portrait.jpg` — classical etching, elder mentor.
- `timothy-portrait.jpg` — classical etching, younger disciple.
- `certificate-texture.jpg` — subtle parchment grain for certificate cards.
- Placeholder MP4: use a small public-domain or skip (poster + play UI only; clicking opens a modal explaining video coming soon, or we wire a `<video src>` slot the client can replace).

### SEO (head() in index route)
Title: "Paul & Timothy Center — Bible-Centered Training | Word-Life Foundation". Description, OG title/description/image (founder poster), Twitter card. Single H1 in hero.

### Files to create/modify
- `src/styles.css` — add tokens + fonts + keyframes
- `src/routes/__root.tsx` — add font `<link>` tags + global meta defaults
- `src/routes/index.tsx` — compose sections + head metadata
- `src/components/landing/SiteNav.tsx`
- `src/components/landing/Hero.tsx`
- `src/components/landing/PaulTimothyDialogue.tsx`
- `src/components/landing/VisionMission.tsx`
- `src/components/landing/LocationsAtlas.tsx`
- `src/components/landing/CertificatesShowcase.tsx`
- `src/components/landing/AssessmentForm.tsx`
- `src/components/landing/References.tsx`
- `src/components/landing/SiteFooter.tsx`
- `src/hooks/useInView.ts`
- `src/assets/*` — generated images

### Out of scope (ask if needed later)
- Real backend for assessment submissions (currently client-only). Can wire to Lovable Cloud later.
- Actual founder video file — leaving a slot for the client to drop in the real MP4 / YouTube embed.
