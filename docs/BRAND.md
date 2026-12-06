# Vivoki Brand Reference

Extracted from https://vivoki.ai on 6 Dec 2026 using Playwright (Chromium, Windows). All values are **computed styles** read from the live page, not guesses. Permission to use the brand assets was confirmed by the user.

## Reference files

| File | What |
|---|---|
| `docs/reference/vivoki-desktop-1440-full.png` | Full page, 1440px (11,759px tall) |
| `docs/reference/vivoki-desktop-1440-hero.png` | First viewport, 1440×900 |
| `docs/reference/vivoki-mobile-375-full-part1.png` | Full page, 375px, top half |
| `docs/reference/vivoki-mobile-375-full-part2.png` | Full page, 375px, bottom half (page is 17,503px tall, too tall for a single capture) |
| `docs/reference/vivoki-mobile-375-hero.png` | First viewport, 375×812 |
| `docs/reference/vivoki-og-image.png` | Their current OG image (1200×630) |
| `docs/reference/vivoki-favicon-preview.png` | Their current favicon, rendered |

Screenshots were taken after rejecting non-essential cookies, so the consent banner is not in them.

## Brand assets (`public/brand/`)

| File | Source | Notes |
|---|---|---|
| `iwil-ignite-logo.png` | `https://vivoki.ai/l.png` | **IWIL Ignite** parent logo. Globe mark + "IWIL Ignite" + tagline "Building Digital Leaders for the century", white on navy. **Raster, 143×45px, 7 KB**: too small for retina, no SVG exists. |
| `favicon.ico` | `https://vivoki.ai/favicon.ico` | 256×256. **This is the default Next.js/Vercel triangle**, not a Vivoki mark. Do not reuse it as-is. |

**There is no Vivoki logo.** I checked `/logo.svg`, `/logo.png`, `/vivoki.svg`, `/vivoki.png`, `/vivoki-logo.*`, `/icon.*`, `/apple-icon.png`, `/apple-touch-icon.png` and the manifests: all 404. Neither the page nor the network log references any other image. Inside the product mockup, "Vivoki" appears as **plain text next to a blue rounded square with the letter "A"**: a placeholder, not a mark.

## Colour

### Tokens declared on `:root`

| Token | Hex | Use |
|---|---|---|
| `--navy` / `--foreground` | `#130047` | Body text, default foreground |
| *(class value)* | `#110045` | Headlines, primary button bg (used in classes; a near-duplicate of `--navy`) |
| `--blue` / `--primary` | `#168FF0` | Italic accent line, eyebrows, links, highlights |
| `--globe-cyan` / `--ring` | `#02B7EB` | Focus ring, sidebar primary |
| `--soft-blue` / `--secondary` / `--muted` | `#F4F8FC` | Eyebrow pill bg, subtle fills |
| `--soft-cyan` / `--accent` | `#EBF7FD` | Accent tint |
| `--soft-lavender` | `#F3F0FC` | Card tint |
| `--soft-mint` | `#EEFBF7` | Card tint |
| `--muted-foreground` | `#5B668B` | Muted text |
| `--border` / `--input` | `#E3EAF3` | Borders and dividers |
| `--destructive` | `#EF4444` | Errors |
| `--sidebar` | `#130047` | (token; the mockup actually uses `#0A1128`) |
| `--sidebar-accent` | `#1D0B58` | |
| `--sidebar-border` | `#251166` | |
| `--radius` | `0.75rem` | Base radius token |

The `.dark` block repeats the light values, so there is **no real dark theme**.

### Other colours used directly in classes

| Hex | Where |
|---|---|
| `#FAFCFF` | Hero section background |
| `#FFFFFF` | Page background |
| `#626B94` | Hero supporting paragraph |
| `#CBD5E1` | Secondary button border |
| `#1D0A5E` | Primary button hover |
| `#0A1128` | Mockup sidebar and dark "matrix" card |
| `#151F3D` | Mockup sidebar border |
| `#15234A` → `#0D1630` | Readiness-index card gradient (top → bottom) |
| `#1E3A8A` @ 50% / `#3B82F6` @ 50% | Active sidebar item bg / border |
| `#FAFAFA` | Mockup content panel |
| `#38BDF8` | Eyebrow on the dark final-CTA band |
| green (Tailwind emerald) | "Free" and "Verified" chips |

## Typography

| Role | Family (computed) | Size / weight / line-height / tracking | Colour |
|---|---|---|---|
| **Hero headline (h1)** | `ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` | 62px (lg), 400, 1.12 (69.44px), −1.55px (`tracking-tight`). Responsive: `text-4xl` → `sm:text-5xl` → `md:text-6xl` → `lg:text-[62px]` | `#110045` |
| **Italic accent line** (`<span>` in h1) | same serif, *italic* | same as h1 | `#168FF0` |
| Section headings (h2) | same serif, with an italic `#168FF0` span for the key phrase | 38–46px, 400 | `#110045` |
| **Body / supporting text** | `Inter, system-ui, -apple-system, …` | 20px (md+; 16px base, 18px sm), 400, 1.625 (32.5px) | `#626B94` |
| Eyebrow pill | Inter | 13px, 700, uppercase, +3.25px (`0.25em`) | `#168FF0` on `#F4F8FC`, 1px `#E3EAF3` border |
| Nav links | Inter | 14px, 500 | `#130047` |
| Mockup headings | `Sora, Inter, …` | 16–20px, 700–900 | `#110045` / white |

**Loaded web fonts:** Inter 400/500/600/700/800 and Sora 700/800. **No serif web font is loaded.** The headline's `ui-serif` stack renders as **New York on Safari/macOS, Georgia on Windows Chrome, and Times-like serifs elsewhere**, so the signature headline looks different on every OS.

**Pattern to keep:** serif headline in navy, with **one italic blue phrase**. This is the most recognisable part of Vivoki's identity ("Understand your AI readiness. *Build real capability.*").

## Components

### Primary button ("Take the Assessment")
- Background `#110045`, text `#FFFFFF`, hover `#1D0A5E`.
- Inter 18px / 700, line-height 28px.
- Padding 18px 40px; height 64px.
- **Border radius 7.2px** (Tailwind `rounded-sm` against `--radius: .75rem`).
- Shadow: `0 4px 6px -1px #110045/15%, 0 2px 4px -2px #110045/15%` (Tailwind `shadow-md shadow-[#110045]/15`).
- Trailing arrow icon, gap 10px.

### Secondary button ("Request a Demo")
- Background `#FFFFFF`, text `#110045`, 1px `#CBD5E1` border; hover bg `#F4F8FC`.
- Same type, padding and radius (7.2px).
- Shadow: `0 1px 2px 0 rgba(0,0,0,.05)` (`shadow-xs`).
- Leading building icon in `#168FF0`.

### Nav "Get Started" button
- `#110045` bg, white, Inter 14px / 700, padding 10px 24px, radius 7.2px.
- Shadow `0 4px 6px -1px rgba(0,0,0,.1), 0 2px 4px -2px rgba(0,0,0,.1)`.
- Hover: `-translate-y-0.5`.

### Header
- Fixed, height ≈81px.
- `bg-white/90` + `backdrop-blur(8px)`, bottom border `slate-100/80`.

### Dashboard preview (hero mockup)
- **Frame:**
  - `bg-white/95` + `backdrop-blur-md`
  - 1px `#E3EAF3` border
  - **radius 7.2px**
  - **shadow `0 20px 50px -12px rgba(0,0,0,.10)`**
  - 1188×572px at 1440 viewport, `min-h-[490px]`, `overflow-hidden`
- **Sidebar:**
  - 224px wide, bg `#0A1128`, right border `#151F3D`
  - Active item: bg `#1E3A8A`/50%, border `#3B82F6`/50%, radius 9.6px, 11px / 500 white text
- **Content panel:**
  - bg `#FAFAFA`, padding 20px
  - Greeting "Good evening, Sarah!" in Sora 16–18px / 700
  - Breadcrumb, green "VERIFIED" chip, search field
- **Dark "AI Intelligence Matrix" card:**
  - bg `#0A1128`, radius 7.2px, dotted-grid texture
  - shadow `0 1px 3px rgba(0,0,0,.1), 0 1px 2px -1px rgba(0,0,0,.1)`
- **Readiness-index card:**
  - gradient `#15234A → #0D1630`
  - 1px `#168FF0`/60% border, radius 7.2px
  - **glow shadow `0 10px 30px -5px rgba(22,143,240,.30)`**
  - Shows a **78/100 ring**, "Proficient", "Top 22% of cohort", "4 domains tested"
- **Persona used:** "Sarah Jenkins".

## Positioning and language to carry forward

- **Category label:** "AI Skill Intelligence Platform" (eyebrow), "AI Skills Intelligence" (product sublabel).
- **Core promise:** "Understand your AI readiness. *Build real capability.*"
- **Key phrases:** AI readiness, practical AI judgment, real-world workplace scenarios, personalized learning path, readiness index, verified certificate, workforce capability.
- **Four domains (pillars):** **Foundational AI · Functional AI · Compliance & Ethics · Security & Risk** (the on-page "Strategic Capability Pillars" section; the OG image calls the first one "AI Foundations", so use the on-page name).
- **Role tracks:** Engineering, HR, Finance, Leadership ("over 75 authentic role simulations", per the OG image).
- **Credibility claims on the page** (verified in the page text; reuse only these, don't invent new numbers):

  | Claim | Where on vivoki.ai |
  |---|---|
  | "75+ Simulation Scenarios" | link in the `#demo-video` section |
  | "4 core domains" / "four essential domains" | `#how-it-works`, `#domains`, footer |
  | "40 questions · about 45 min · Free · Verified certificate" | hero and the closing assessment section |

  **Do not reuse:** "UNESCO & NIST-aligned" and "over 75 authentic role simulations". They appear **only in the OG image**, not on the page. The role tracks "Engineering, HR, Finance, Leadership" appear only in the meta description.
- **Page meta:** title "Vivoki — AI Readiness, Diagnostics & Workplace Simulations".

## Decisions for the redesign

These are final and supersede the measurements above wherever they differ.

### Logo
- **Typeset wordmark:** "Vivoki" in **Sora 700**, `#110045` (white on dark backgrounds).
- Followed by a thin divider, the word "by", and the **real IWIL Ignite logo** (`public/brand/iwil-ignite-logo.png`), rendered with `next/image` at fixed width and height so it causes no layout shift.
- Used in the **header and footer**.

### Fonts (all via `next/font/google`)

| Role | Font |
|---|---|
| Headlines (h1, h2, the italic accent phrase) | **Gelasio** 400 and 400 italic. Metric-compatible with Georgia, so it keeps the current look and renders the same on every OS. |
| Body and UI text | **Inter** |
| Mockup headings and the wordmark | **Sora** |

Pattern kept: serif headline in navy with **one italic `#168FF0` phrase**.

### Colours

| Role | Hex |
|---|---|
| Primary navy: ink, headlines, primary button | `#110045` |
| Dark app sidebars and dark panels | `#0A1128` |
| Accent | `#168FF0` |
| Body text | `#626B94` |
| Border | `#E3EAF3` |
| Tints | `#F4F8FC` soft blue · `#EBF7FD` soft cyan · `#F3F0FC` soft lavender · `#EEFBF7` soft mint |
| Focus ring | `#02B7EB` |
| Hero background | `#FAFCFF` |

`#130047` is retired; use `#110045` everywhere.

**Contrast (WCAG AA).** Small text must reach 4.5:1 on white and on the tints, so:

- `#168FF0` stays the accent for fills, rings, bars and the large italic headline phrases (3:1 is enough for large text). Small accent text on light backgrounds, and white text on accent fills, use `#0A6FC2` (`accent-strong`).
- Secondary text is `#666E91`.
- Status colours in the mockups: success `#0B7F59`, warning `#B45309`, danger `#C81E1E`.
- On dark panels, muted white text is at least 60% opacity.

**Section rhythm.** Backgrounds alternate: hero `#FAFCFF` with a drifting gradient mesh, Assess white, Practice `#F4F8FC`, Learn white, Evaluate a slightly deeper `#EBF2FB` (`soft-deep`), then the navy CTA. One or two key cards per section use the larger brand glow `shadow-glow-lg`.

### Radius
- **12px** for cards and app windows.
- 10px for buttons and inputs, 6px for chips (proposed, to keep a clear hierarchy).

### Shadows (kept from the current site)
- Window: `0 20px 50px -12px rgb(0 0 0 / 0.10)`
- Readiness glow: `0 10px 30px -5px rgb(22 143 240 / 0.30)`
- Primary button: `0 4px 6px -1px rgb(17 0 69 / 0.15), 0 2px 4px -2px rgb(17 0 69 / 0.15)`

### Favicon
- A typographic **"V"** in Gelasio, white on a `#110045` rounded square.
- Generated by `app/icon.tsx` (32px) and `app/apple-icon.tsx` (180px). The Vercel default favicon is not reused.

### OG image (1200×630)
- Generated by `app/opengraph-image.tsx`.
- Navy background with a soft blue glow, the "Vivoki" wordmark, the Gelasio headline with its italic blue phrase, the 4-step journey strip, and "by IWIL Ignite".
- Uses Gelasio TTFs (OFL) committed in `assets/fonts/`, because ImageResponse cannot read WOFF2.

### Persona
- **Ananya Iyer**, Senior Financial Analyst (FP&A) at the fictional **Halden Financial**. This is deliberately different from the current site's "Sarah Jenkins".

### Labelling
- Footer note: **"Concept redesign by Tejas More · illustrative data"**.
- The page sets `robots: { index: false }` so it is never mistaken for, or competes with, the real vivoki.ai.
