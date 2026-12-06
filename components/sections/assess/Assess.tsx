"use client";

import { motion, useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { Reveal } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { assessment } from "@/lib/data/assessment";
import { company, persona } from "@/lib/data/persona";
import { cn } from "@/lib/cn";
import { BreakdownCard, FeedbackCard, QuestionPanel, ScoreCard } from "./AssessPanels";

const steps = [
  {
    title: "Role-based scenarios",
    body: `${assessment.totalQuestions} questions in ${assessment.durationLabel}, written around the work people actually do. Ananya's are finance scenarios, like whether to paste a client-level export into the company copilot.`,
  },
  {
    title: "One readiness score",
    body: "Every answer feeds a single readiness index from 0 to 100, banded from Emerging to Advanced. Ananya starts at 62: Developing.",
  },
  {
    title: "Competency breakdown and feedback",
    body: "Scores split across the four core AI domains, with written AI feedback. Her gap is clear: Compliance & Ethics at 48, and it becomes the first thing she practices.",
  },
] as const;

export function Assess() {
  const [activeStep, setActiveStep] = useState(0);
  // Bars grow the first time the breakdown step is reached, then stay grown.
  const [barsShown, setBarsShown] = useState(false);
  const handleActive = useCallback((index: number) => {
    setActiveStep(index);
    if (index === 2) setBarsShown(true);
  }, []);

  return (
    <section id="assess" aria-labelledby="assess-title" className="relative border-t border-line bg-white">
      <div className="container-page py-20 sm:py-24 lg:pt-28 lg:pb-16">
        {/* Desktop: steps scroll on the left, the window stays pinned on the right. */}
        <div className="hidden lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14 xl:gap-20">
          <div>
            <SectionHeader
              id="assess-title"
              eyebrow="01 · Assess"
              align="left"
              title={
                <>
                  Know exactly where your people <Accent>stand.</Accent>
                </>
              }
              subline="A role-based AI readiness diagnostic that measures what people can do with AI, not just what they've heard about it."
            />
            <ol className="mt-6">
              {steps.map((step, i) => (
                <DesktopStep key={step.title} index={i} active={i === activeStep} onActive={handleActive} />
              ))}
            </ol>
          </div>
          <div>
            <div className="sticky top-24 [@media(max-height:820px)]:top-[78px]" aria-hidden="true">
              {/* Short viewports: shrink with a transform so the pinned window always fits. */}
              {/* The negative margin gives back the height the scale removes, so the window stays pinned through step 3. */}
              <div className="origin-top [@media(max-height:820px)]:-mb-[72px] [@media(max-height:820px)]:scale-[0.9]">
                <AssessWindow activeStep={activeStep} barsShown={barsShown} />
              </div>
            </div>
          </div>
        </div>

        {/* Mobile and tablet: each step is followed by its own cropped card. */}
        <div className="lg:hidden">
          <SectionHeader
            eyebrow="01 · Assess"
            title={
              <>
                Know exactly where your people <Accent>stand.</Accent>
              </>
            }
            subline="A role-based AI readiness diagnostic that measures what people can do with AI, not just what they've heard about it."
          />
          <ol className="mx-auto mt-12 max-w-xl space-y-12">
            <MobileStep index={0}>
              <div className="rounded-card border border-line bg-[#fafbfd] p-4 shadow-card">
                <QuestionPanel />
              </div>
            </MobileStep>
            <MobileStep index={1}>
              <ScoreCard className="shadow-glow-lg" />
            </MobileStep>
            <MobileStep index={2}>
              <MobileBreakdown />
            </MobileStep>
          </ol>
        </div>
      </div>
    </section>
  );
}

function StepText({ index, active = true }: { index: number; active?: boolean }) {
  const step = steps[index];
  return (
    <>
      <p
        className={cn(
          "font-display text-xs font-bold tabular-nums transition-colors duration-300",
          active ? "text-accent-strong" : "text-subtle",
        )}
      >
        0{index + 1}
      </p>
      <h3
        className={cn(
          "mt-1.5 font-serif text-[26px] leading-tight transition-colors duration-300",
          active ? "text-navy" : "text-body",
        )}
      >
        {step.title}
      </h3>
      <p
        className={cn(
          "mt-2.5 text-base leading-relaxed transition-colors duration-300",
          active ? "text-body" : "text-subtle",
        )}
      >
        {step.body}
      </p>
    </>
  );
}

function DesktopStep({
  index,
  active,
  onActive,
}: {
  index: number;
  active: boolean;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  // A step is "current" while it crosses the middle band of the viewport.
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });
  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <li
      ref={ref}
      className="flex min-h-[40svh] items-center first:min-h-[30svh] first:items-start first:pt-10 last:min-h-[48svh] last:items-start last:pt-[6svh] [@media(min-height:821px)]:last:min-h-[36svh]"
    >
      {/* Inactive steps recede by color, not opacity, so their text keeps AA contrast. */}
      <div
        className={cn("border-l-2 py-1 pl-6 transition-colors duration-500", active ? "border-accent" : "border-line")}
      >
        <StepText index={index} active={active} />
      </div>
    </li>
  );
}

function MobileStep({ index, children }: { index: number; children: ReactNode }) {
  return (
    <li>
      <Reveal>
        <StepText index={index} />
      </Reveal>
      <Reveal delay={0.1} className="mt-5">
        {children}
      </Reveal>
    </li>
  );
}

function MobileBreakdown() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <div ref={ref} className="space-y-3">
      <BreakdownCard active={inView} className="shadow-card" />
      <FeedbackCard className="shadow-card" />
    </div>
  );
}

/** Highlights one region of the window: full opacity and a slight lift; the rest recede. */
function Region({ focused, className, children }: { focused: boolean; className?: string; children: ReactNode }) {
  return (
    <motion.div
      className={cn("relative", className)}
      initial={false}
      animate={{ opacity: focused ? 1 : 0.7, scale: focused ? 1.02 : 1 }}
      transition={{ duration: 0.5 }}
    >
      {children}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-[14px] ring-2 ring-accent/35"
        initial={false}
        animate={{ opacity: focused ? 1 : 0 }}
        transition={{ duration: 0.5 }}
      />
    </motion.div>
  );
}

function AssessWindow({ activeStep, barsShown }: { activeStep: number; barsShown: boolean }) {
  return (
    <AppWindow glow title={<>Vivoki Assess · {company.name}</>} className="select-none" bodyClassName="bg-[#fafbfd]">
      <div className="flex h-12 items-center justify-between gap-3 border-b border-line bg-white px-4">
        <div className="flex min-w-0 items-center gap-2 text-[12px]">
          <Avatar person={persona} size="sm" className="ring-0" />
          <span className="font-semibold text-navy">{persona.name}</span>
          <span className="truncate text-subtle">{persona.role}</span>
        </div>
        <Chip tone="accent">
          {assessment.answered} of {assessment.totalQuestions} answered
        </Chip>
      </div>
      <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] gap-3 p-3.5">
        <Region focused={activeStep === 0}>
          <div className="h-full rounded-card border border-line bg-white p-4">
            <QuestionPanel dense />
          </div>
        </Region>
        <div className="flex flex-col gap-3">
          <Region focused={activeStep === 1}>
            <ScoreCard dense />
          </Region>
          <Region focused={activeStep === 2} className="flex flex-col gap-3">
            <BreakdownCard active={barsShown} dense />
            <FeedbackCard dense />
          </Region>
        </div>
      </div>
    </AppWindow>
  );
}
