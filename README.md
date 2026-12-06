# Vivoki: from AI readiness to real capability

A concept landing page for [Vivoki](https://vivoki.ai) by IWIL Ignite. Today's site presents Vivoki mainly as an assessment. This page presents it as one connected platform that **assesses** people, lets them **practice** real work, helps them **learn** what they're missing, and **evaluates** them with an AI interviewer.

**Live:** [vivokiai.vercel.app](https://vivokiai.vercel.app) · **Repo:** [github.com/TejasMore09/vivoki-landing](https://github.com/TejasMore09/vivoki-landing)

![Hero at 1440px: headline, journey stepper and the tilted product composition](docs/screenshots/desktop-hero.png)

> Concept redesign by Tejas More. Every person, company and score on the page is illustrative.
>
> **`noindex` is deliberate.** It keeps this concept out of search results so it never competes with the real vivoki.ai. It's also the only reason Lighthouse's SEO score is below 90: the one failing audit is "page is blocked from indexing".

---

## Design rationale

### Positioning: an evolution, not a rebrand

The current site already owns two strong phrases: *AI skill intelligence* and *AI readiness*. The new page keeps both and adds what's missing, which is what happens **after** the score.

- **Headline:** "From AI readiness to *real capability.*" It reads as a journey and keeps their signature pattern: a serif navy headline with one italic blue phrase.
- **One sentence carries the whole platform.** "Assess your teams, let them practice real work in job simulations, close gaps with an AI tutor, and verify readiness with AI interviews, all on one connected platform."
- **The page is written for buyers** (HR, L&D, hiring leads). The main CTA is "Book a demo"; "Take the free assessment" is second. Both go to the real vivoki.ai pages.
- **No made-up social proof.** The only claims on the page are ones vivoki.ai already makes on its own page: 4 core AI domains, 75+ simulation scenarios, 40 questions in about 45 minutes, a verified certificate. There are no customer logos, testimonials or usage numbers.

### One persona, one thread

The brief asks for one employee followed through all four steps. Here that's **Ananya Rao**, a Senior Financial Analyst (FP&A) at the fictional **Halden Financial**, a firm rolling out an AI copilot to its finance teams. Her story goes from **62 to 81**, and every section shows one piece of evidence for it:

| Step | What the visitor sees | The thread |
|---|---|---|
| **Assess** | Question 14 of 40: should she paste a client-level revenue export into the copilot? | Compliance & Ethics comes out lowest at **48**. Readiness index **62 · Developing**. |
| **Practice** | A Q3 variance spreadsheet with a copilot beside it, a task checklist and an action log | The copilot says West missed plan by ₹1.8 Cr; the ledger says ₹1.4 Cr. She **flags the ₹0.4 Cr error** instead of quietly fixing it, then her CFO pushes her to send it anyway. |
| **Learn** | A 4-week path built from her gaps, a curriculum and an AI tutor | The tutor uses **her own sandbox result** to teach "Verify → Annotate → Escalate". |
| **Evaluate** | An AI interviewer, a verified report with a Week 0 / Week 4 toggle, and a team view | **62 → 81 · Proficient**, "Ready for copilot rollout in FP&A". 27 of 38 analysts in her team are ready. |

All of this lives in typed modules under [`lib/data/`](lib/data), so no section has its own copy of a number. The readiness index is *computed* as the mean of the four domain scores in [`persona.ts`](lib/data/persona.ts), so 62 and 81 can't drift between sections. The final CTA recaps the four numbers, and they come from the same source.

Practice has two more tracks, so the story isn't only about finance:
- **HR:** Meera audits an AI-ranked shortlist that penalizes career gaps.
- **Engineering:** Karan reviews an AI-suggested function with a hard-coded key and an unsafe SQL query.

### After the journey: the buyer's view and their questions

Two sections sit between Evaluate and the final CTA, for the person who signs the contract.

**05 · For organizations.** An admin dashboard for Halden Financial, built in code. Before designing it I studied the HR dashboard in vivoki.ai's organization sandbox. It has useful pieces (headline tiles, a 4-domain profile, maturity bands), but it competes with itself: six colored badges in the sidebar, four header buttons in different colors, a radar chart whose values are repeated underneath, and nothing that says what to do next. This version keeps the useful data and drops the noise:

- **Four KPI tiles:** 540 employees assessed, 312 ready for AI rollout (58%), average readiness 66, 1,284 simulations completed.
- **A department × domain heatmap** (Finance, HR, Engineering, Sales, Operations against the four core domains) on a single soft blue scale. Compliance & Ethics is the palest column and is labeled "Weakest" (company average 56).
- **Top gaps across the company**, each with the number of people affected.
- **Recommended next:** one learning path per team with an owner, most urgent team first.
- **One color does the work.** Blue for data, amber only for the weakest domain, navy for text.
- **Consistent with the story.** Every total is derived from the department rows in [`organization.ts`](lib/data/organization.ts). Finance includes the FP&A cohort from Evaluate (27 of 38 ready, 71%), and Finance's recommended path is Ananya's "Responsible AI for Finance".
- **Phones:** KPI tiles go 2×2 and the heatmap becomes one card per department with four small bars.

**FAQ.** "Questions, *answered.*" Five questions a buyer asks, answered only with claims the page already makes (4 domains, 40 questions in about 45 minutes, free, verified certificate). It's an accessible accordion (button + region pattern, first item open), and the last answer links to the demo form.

"Organizations" is in the nav, the mobile menu and the footer.

### Brand decisions

Every value was read from vivoki.ai's computed styles, not guessed. The full reference, with sources, is in [`docs/BRAND.md`](docs/BRAND.md). The main calls:

- **Headline font.** Their headline uses `ui-serif`, which renders as New York on a Mac, Georgia on Windows and Times elsewhere. I swapped in **Gelasio**, which has the same metrics as Georgia, so the look stays and is the same on every device. **Inter** is kept for body text and **Sora** for mockup headings, as on the live site.
- **Colors.** Navy `#110045`, accent `#168FF0`, the app's dark sidebar `#0A1128` and their four soft tints are all kept. The near-duplicate navy `#130047` is retired.
- **Contrast fixes (WCAG AA).** Small accent text uses a darker `#0A6FC2`. Secondary text and the mockups' status colors are darkened so all visible text reaches 4.5:1.
- **Logo.** There's no Vivoki logo file (I checked the usual paths). So the wordmark is set in type, followed by "by" and the real IWIL Ignite logo.
- **Favicon and share image.** The site currently uses the default Vercel favicon. The new favicon (a Gelasio "V") and the share image are generated in code with `next/og`.
- **Section rhythm.** Backgrounds alternate white and pale blue, Evaluate gets a deeper tint, and the page ends on a navy band. One or two key cards per section get the brand's blue glow.

### Motion choices

Motion here has to explain the product, not just decorate it. Only `transform` and `opacity` are animated. With *reduced motion* switched on, every moment below shows its finished state.

| Section | Moment | Why |
|---|---|---|
| Hero | **Auto-cycling journey.** The stepper moves through the four steps every 3.5 s, and the app window and matching side card change with it. It pauses on hover or focus, when the hero is off screen, and when the tab is hidden. | All four steps are visible from the first frame. The cycle shows they belong to one product. |
| Hero | **Depth.** The composition sits in a slight 3D tilt, with side cards at different depths. It tilts toward the pointer on desktop and **flattens as you scroll**. | Gives the hero presence without a 3D library. |
| Assess | **Scroll-linked walkthrough.** The assessment window stays pinned while three steps scroll past. Each step lights up its part of the UI (question, score, breakdown). | Explains three features without three screenshots. |
| Practice | **Task replay, on request.** The sandbox always shows the finished, flagged state. "Replay task" plays it back: a ghost cursor redacts the client column, prompts the copilot and flags the wrong cell, the checklist ticks in step, then the CFO's message slides in. | Shows that people *do the work*, without ever leaving the mockup half-built for someone scrolling past. |
| Learn | **Her real progress, always.** The path renders with Week 1 done and Week 2 at 60% from the first paint. The tutor chat plays in order. | The path reads as progress she has already made, never as an empty plan. |
| Evaluate | **Week 0 → Week 4.** The report animates from baseline to verified. The score counts up in fixed-width numbers, so nothing shifts. A toggle lets you compare. | The before and after is the payoff of the whole story. |
| Organizations | **Settle in.** The KPI tiles count up once and the heatmap rows fade in one after another. The dashboard shows its final numbers until it's about to scroll in, so it's never caught half-built. | Numbers land as the reader arrives, without turning the dashboard into a show. |
| Final CTA | **Recap.** The four step cards light up one after another. | Ends on the full journey in one line. |

---

## Screenshots

### Desktop (1440px)

| Assess | Practice |
|---|---|
| ![Assess: pinned assessment window with question, readiness index and competency breakdown](docs/screenshots/desktop-assess.png) | ![Practice: Halden Ledger sandbox with the flagged West cell, task checklist and the CFO scenario card](docs/screenshots/desktop-practice.png) |
| **Learn** | **Evaluate** |
| ![Learn: four-week learning path and the AI tutor window](docs/screenshots/desktop-learn.png) | ![Evaluate: AI interviewer, the verified report at week 4 and the cohort card](docs/screenshots/desktop-evaluate.png) |

![Final call to action on navy with the four-step recap](docs/screenshots/desktop-cta.png)

### Mobile (375px)

Dense mockups get their own phone layouts instead of being shrunk. For example, the spreadsheet turns into a list of region cards, and the hero stepper becomes tabs on top of the window.

<p>
  <img src="docs/screenshots/mobile-hero.png" width="250" alt="Mobile hero with full-width CTAs and the journey tabs">
  <img src="docs/screenshots/mobile-practice.png" width="250" alt="Mobile Practice: spreadsheet rows as cards with the flagged West row">
  <img src="docs/screenshots/mobile-evaluate.png" width="250" alt="Mobile Evaluate: readiness report with the week toggle">
</p>

---

## Accessibility and performance

- **Keyboard and screen readers:**
  - Skip link, sticky nav that highlights the current section, visible focus rings.
  - Mobile menu: focus stays inside it, Esc closes it, the page behind doesn't scroll.
  - Practice tabs and the report's week toggle follow the WAI-ARIA tabs pattern (arrow keys, Home/End).
- **Contrast:** all visible text passes WCAG AA at 1440px and 375px.
- **Reduced motion:** respected everywhere, through `MotionConfig reducedMotion="user"` plus explicit checks for the auto-cycle, parallax, tilt, replay and the background gradient.
- **Rendering:**
  - Every route is statically prerendered, including the icons and the share image.
  - Mockups are HTML and inline SVG, with no images, chart libraries or 3D libraries.
  - Fonts load through `next/font`.
  - Mockups reserve their space, so nothing shifts as the page loads.
- **Hydration-safe:** mock data is fixed (no `Math.random`, no `Date.now`), so the server and the browser always render the same markup.

## Stack

- **Next.js 16** (App Router, Turbopack), **React 19**, **TypeScript**
- **Tailwind CSS v4**, with brand tokens defined in `@theme` in [`app/globals.css`](app/globals.css)
- **motion** (`motion/react`) for animation
- **lucide-react** for icons
- **next/og** for the favicon, Apple icon and share image
- Deployed on **Vercel**

## Project structure

```
app/                 layout, page, global styles, icon / apple-icon / opengraph-image
components/
  layout/            Navbar, MobileMenu, Footer, Wordmark
  ui/                Button, Chip, Avatar, Tabs (WAI-ARIA), SectionHeader
  mockups/           AppWindow, AppSidebar, ScoreRing, MeterBar, ChatBubble,
                     ChecklistItem, FloatingCard, GhostCursor, Waveform
  motion/            MotionProvider, Reveal
  sections/          hero/ assess/ practice/ learn/ evaluate/ organizations/ faq/ cta/
hooks/               useActiveSection, useAutoCycle, useMediaQuery, useFitScale
lib/
  data/              persona, assessment, practice, learning, evaluation, organization, faq (typed mock data)
  types.ts  links.ts  og.ts  cn.ts
assets/fonts/        TTFs for next/og (Gelasio and Geist, both SIL OFL)
docs/                BRAND.md (brand reference), REQUIREMENTS.md, reference/ and screenshots/
```

Mockups are built from small shared building blocks (`AppWindow`, `ScoreRing`, `MeterBar`, `ChatBubble` and so on). Each section only arranges them and passes in data. Components are `"use client"` only where they need state or motion.

## Run it locally

You need Node.js 20.9 or later.

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script | What it does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build (every route is static) |
| `npm start` | Serves the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run format` | Prettier, with Tailwind class sorting |

## Credits

- Brand values, positioning language and the IWIL Ignite logo come from [vivoki.ai](https://vivoki.ai).
- Fonts: [Gelasio](https://github.com/SorkinType/Gelasio), Inter, Sora and Geist, all under the SIL Open Font License.
- Persona, company, colleagues and scores are fictional.
