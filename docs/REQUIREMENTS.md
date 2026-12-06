# Vivoki Landing Page — Requirements

Source: `docs/assignment.pdf` (IWIL Ignite, round 2). This file is the single checklist for the build.

## Deadline & submission

- **Hard deadline:** Monday 7 Dec 2026, **5:00 PM IST**.
- **Target:** submitted by **3:00 PM IST** (2-hour buffer).
- **Deliverables to send:** live **Vercel link** + **public GitHub repo**.
- **How:** reply-all to the original email thread.

## Objective

Vivoki's current site presents it mainly as an assessment tool. The new landing page must reposition it as one **integrated platform**:

- it **assesses** people,
- lets them **practice** in realistic simulated workplaces,
- helps them **learn** and close skill gaps,
- and **evaluates** them with AI interviews and reports.

It should do this mostly through **realistic, detailed product UI mockups and motion**, with concise copy, so an organisation's buyer (HR / L&D / hiring) understands the value within a few seconds.

**Positioning:** keep Vivoki's current language (*AI skill intelligence*, *AI readiness*) so the new page feels like an evolution, not a rebrand.

## Persona journey (narrative spine)

- One **fictional employee** is followed through **Assess → Practice → Learn → Evaluate**.
- Same name, role, avatar, skills and scores in every section (e.g. a competency that is weak in Assess is practised in the sandbox, tutored in Learn, and shows improvement in the Evaluate report).
- **Hero pillars appear in the same order:** Assess → Practice → Learn → Evaluate.
- All persona data lives in one typed mock-data module and is imported everywhere — never duplicated inline.

## Required sections (in this order)

- [ ] **S1 Hero**
  - Strong headline with the complete value proposition.
  - Short supporting description.
  - Primary and secondary CTA.
  - Visually rich composition of realistic UI mockups.
  - Immediately communicates Assess, Practice, Learn (and Evaluate) as one connected platform.
  - **Gets the most design attention.**
- [ ] **S2 Assess**
  - Assessment interface.
  - Readiness score.
  - Competency breakdown.
  - Evaluation preview (a score snapshot, distinct from the full S5 report).
- [ ] **S3 Practice in Real Environments**
  - Interactive sandboxes and workplace scenarios.
  - Realistic mock apps: HR workspace / finance application / engineering environment.
  - Makes clear candidates *perform tasks*, not just answer questions.
  - **Keyboard-accessible tabs** to switch between environments.
- [ ] **S4 Learn & Improve**
  - AI Tutor.
  - Personalised learning path.
  - Curriculum interface.
- [ ] **S5 Intelligent Evaluation**
  - AI Interviewer.
  - AI-powered evaluation and feedback.
  - Full candidate report.
- [ ] **S6 Final CTA**
  - Strong closing message aimed at organisations.
- [ ] **Nav + footer** (not in the brief, but expected).

### Product-area coverage (each needs a visible mockup)

| Product area | Section |
|---|---|
| AI-Powered Assessments | S2 |
| Interactive Sandboxes | S3 |
| Workplace Scenarios | S3 |
| AI Tutor | S4 |
| Learning Paths & Curriculum | S4 |
| AI Interviewer | S5 |
| AI Evaluation & Reports | S5 (preview in S2) |

## Design

- [ ] Follow vivoki.ai brand colours, typography, logo and visual identity — see `docs/BRAND.md`. Use exact values, not guesses.
- [ ] Premium, modern SaaS look; consistent with the brand but visibly improved.
- [ ] Realistic, detailed UI mockups **built in code** (not screenshots, not icons or illustrations).
- [ ] Tasteful animations and transitions, including at least one or two **genuine scroll-linked** interactions (not only fade-ins).
- [ ] Responsive on desktop, tablet and mobile. Dense mockups get **real mobile layouts** (re-stacked or simplified), not just scaled down.
- [ ] Concise copy; the product UI does the explaining.
- [ ] Audience is **organisations**. CTAs speak to buyers (e.g. "Book a demo", "See it in action").
- [ ] CTAs point somewhere real (Vivoki's demo/contact link or an in-page anchor) — no dead `#`.
- [ ] No fabricated social proof (fake customer logos, testimonials, usage stats).
- [ ] No extra sections that dilute the brief (pricing, FAQ, testimonials).

## Interactivity

- [ ] **Sticky nav** with **active-section highlight** while scrolling.
- [ ] **Mobile menu** (accessible: focus handling, Esc to close).
- [ ] **Keyboard-accessible tabs** in Practice (WAI-ARIA tabs pattern: arrow keys, `role="tab"`, `aria-selected`).
- [ ] Hover states on all interactive elements and on mockup cards.
- [ ] Visible focus states.
- [ ] `prefers-reduced-motion` respected.

## Performance

- [ ] **No Plotly, no 3D libraries** (no three.js / R3F / Spline).
- [ ] Charts drawn in **plain SVG**.
- [ ] Fonts loaded with **`next/font`**.
- [ ] Animate **only `transform` and `opacity`**.
- [ ] **Lighthouse 90+** (Performance, Accessibility, Best Practices, SEO).
- [ ] **No layout shift** (CLS ≈ 0): reserve space for mockups and images, explicit sizes.
- [ ] No console errors; proper `<title>`, meta description, favicon, OG image.

## Data

- [ ] **Fixed, deterministic mock data** — no `Math.random()`, no `Date.now()`-driven values (also avoids hydration mismatches).
- [ ] Typed mock-data modules (TypeScript), shared across sections.

## Tech stack

- [ ] Next.js with TypeScript, **`create-next-app` defaults** (App Router, **Tailwind v4** with CSS-first `@theme` tokens).
- [ ] Tailwind CSS.
- [ ] **`motion`** package (`import { motion } from "motion/react"`).
- [ ] Responsive, component-based architecture; reusable mockup primitives (window chrome, score ring, bar, chat bubble, etc.).
- [ ] No backend, AI, auth or real sandbox functionality.
- [ ] Deployed on **Vercel**. Deploy a skeleton early so deployment never becomes a last-minute risk.

## Repo & process

- [ ] **Small, meaningful commits per section** (scaffold, tokens, primitives, hero, S2…S6, polish).
- [ ] **README** with:
  - live link,
  - design rationale (positioning, persona journey, brand decisions, motion choices),
  - screenshots (desktop + mobile),
  - stack and how to run locally.
- [ ] Repo is public before submission.

## Judging priorities (what reviewers will most likely weigh)

1. **Hero, first 5 seconds:** reads as an integrated platform; visually distinctive.
2. **Mockup realism and coverage:** believable data, dense but legible, all 7 areas.
3. **Product understanding and messaging:** the "more than assessments" shift, written for organisations, tight copy.
4. **Brand fidelity:** recognisably Vivoki, improved.
5. **Motion quality:** purposeful, smooth, restrained.
6. **Responsiveness:** especially on phones.
7. **Code quality:** structure, typed data, reuse, README.
8. **Deployment and performance:** fast, stable, no errors.

## Ambiguities and decisions

| Ambiguity | Decision |
|---|---|
| 7 product areas vs 6 sections | Mapping in the table above. AI Interviewer lives in S5. |
| Reports appear in both S2 and S5 | S2 shows a score snapshot; S5 shows the full post-interview report. |
| PDF's Expected Outcome says "Assess, Learn, Practice" | Use the journey order Assess → Practice → Learn → Evaluate everywhere. |
| "Compact" vs 6 mockup-heavy sections | Minimal copy; about one viewport of visuals per section. |
| CTA destinations not specified | Link to Vivoki's real demo/contact, or an in-page anchor. |
| Repo not listed as a deliverable | Submit a public repo anyway. |
| Mockups as images or code | Code. |
| Framer Motion vs `motion` | `motion`. |
| Tailwind v3 vs v4 | v4 (create-next-app default). |
