"use client";

import { useInView, useReducedMotion, useScroll } from "motion/react";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FocusEvent } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { Accent } from "@/components/ui/SectionHeader";
import { useAutoCycle, usePageVisible } from "@/hooks/useAutoCycle";
import { stages } from "@/lib/data/persona";
import { links } from "@/lib/links";
import { HeroComposition, HeroCompositionMobile } from "./HeroComposition";
import { JourneyStepper } from "./JourneyStepper";

/** Time each journey step stays on screen during auto-play. */
const CYCLE_MS = 3500;
/** Auto-play starts once the intro animation has settled. */
const START_DELAY_MS = 1600;

/** Claims taken from the live vivoki.ai page (sources in docs/BRAND.md). */
const trustPoints = ["4 core AI domains", "75+ simulation scenarios", "Verified certificate"];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion() ?? false;
  const inView = useInView(sectionRef, { amount: 0.3 });
  const pageVisible = usePageVisible();
  const [held, setHeld] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setStarted(true), START_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, []);

  const running = started && !reduced && inView && pageVisible && !held;
  const [activeIndex, setActiveIndex] = useAutoCycle(stages.length, CYCLE_MS, running);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  // Pause auto-play while the visitor points at or focuses the interactive area.
  const holdHandlers = {
    onPointerEnter: () => setHeld(true),
    onPointerLeave: () => setHeld(false),
    onFocus: () => setHeld(true),
    onBlur: (event: FocusEvent<HTMLDivElement>) => {
      if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setHeld(false);
    },
  };

  return (
    <section ref={sectionRef} aria-labelledby="hero-title" className="relative overflow-hidden bg-hero">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-dots [mask-image:radial-gradient(ellipse_at_72%_45%,black,transparent_70%)]"
      />
      {/* Gradient mesh: soft brand-blue, cyan and lavender fields drifting slowly behind everything. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-56 right-[-10%] size-[760px] rounded-full bg-[radial-gradient(closest-side,rgb(22_143_240/0.16),transparent)] motion-safe:animate-mesh-a" />
        <div className="absolute top-[30%] right-[22%] size-[560px] rounded-full bg-[radial-gradient(closest-side,rgb(2_183_235/0.11),transparent)] motion-safe:animate-mesh-b" />
        <div className="absolute -bottom-64 -left-40 size-[680px] rounded-full bg-[radial-gradient(closest-side,rgb(124_92_214/0.08),transparent)] motion-safe:animate-mesh-c" />
      </div>

      <div className="relative container-page grid items-center gap-10 pt-8 pb-14 sm:pt-12 lg:grid-cols-12 lg:gap-6 lg:pt-10 lg:pb-16 xl:gap-10">
        {/* 1024–1279: a narrower text column (4/8) so the composition stays large enough to read. */}
        <div className="mx-auto max-w-xl text-center lg:col-span-4 lg:mx-0 lg:max-w-none lg:text-left xl:col-span-5">
          <p className="inline-block rounded-chip border border-line bg-soft px-3 py-1.5 text-[11px] font-bold tracking-[0.22em] text-accent-strong uppercase motion-safe:animate-rise sm:text-xs lg:text-[10.5px] lg:tracking-[0.16em] xl:text-xs xl:tracking-[0.22em]">
            AI Skill Intelligence Platform
          </p>

          <h1
            id="hero-title"
            className="mt-5 font-serif text-[40px] leading-[1.05] tracking-[-0.025em] text-balance text-navy motion-safe:animate-lift sm:text-[52px] lg:text-[42px] xl:text-[60px]"
          >
            From AI readiness to <Accent>real capability.</Accent>
          </h1>

          <p className="mt-5 text-base leading-relaxed text-pretty text-body motion-safe:animate-rise motion-safe:[animation-delay:120ms] sm:text-lg lg:text-base xl:text-lg">
            Assess your teams, let them practice real work in job simulations, close gaps with an AI tutor, and verify
            readiness with AI interviews, all on one connected platform.
          </p>

          <div className="mt-7 flex flex-col gap-3 motion-safe:animate-rise motion-safe:[animation-delay:220ms] sm:flex-row sm:justify-center lg:flex-col lg:justify-start xl:flex-row">
            <ButtonLink href={links.demo} external>
              Book a demo
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </ButtonLink>
            <ButtonLink href={links.assessment} external variant="secondary">
              Take the free assessment
            </ButtonLink>
          </div>

          <a
            href="#assess"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent-strong hover:text-navy motion-safe:animate-rise motion-safe:[animation-delay:300ms]"
          >
            See how it works
            <ArrowDown className="size-3.5" aria-hidden="true" />
          </a>

          <div
            {...holdHandlers}
            className="mt-8 hidden border-t border-line pt-5 motion-safe:animate-rise motion-safe:[animation-delay:380ms] md:block"
          >
            <JourneyStepper activeIndex={activeIndex} onSelect={setActiveIndex} running={running} interval={CYCLE_MS} />
          </div>

          {/* Each point carries its own tick, so a wrapped line never starts with a stray separator. */}
          <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-1.5 text-xs text-subtle lg:justify-start">
            {trustPoints.map((point) => (
              <li key={point} className="flex items-center gap-1.5 whitespace-nowrap">
                <Check className="size-3.5 text-accent-strong" aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>

        <div
          {...holdHandlers}
          className="w-full min-[1360px]:-mr-10 md:mx-auto md:max-w-[660px] lg:col-span-8 lg:mx-0 lg:-mr-4 lg:w-auto lg:max-w-none xl:col-span-7 xl:-mr-6"
        >
          <div className="hidden md:block">
            <HeroComposition activeIndex={activeIndex} scrollProgress={scrollYProgress} reduced={reduced} />
          </div>
          <div className="md:hidden">
            <JourneyStepper
              activeIndex={activeIndex}
              onSelect={setActiveIndex}
              running={running}
              interval={CYCLE_MS}
              compact
              className="mb-3"
            />
            <HeroCompositionMobile activeIndex={activeIndex} />
          </div>
        </div>
      </div>
    </section>
  );
}
