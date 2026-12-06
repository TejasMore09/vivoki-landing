"use client";

import { BadgeCheck, ClipboardCheck, Lightbulb, MessagesSquare, PlayCircle, Sparkles, TrendingUp } from "lucide-react";
import { animate, motion, useInView, useMotionValue, useReducedMotion, useTransform } from "motion/react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { MeterBar } from "@/components/mockups/MeterBar";
import { ScoreRing } from "@/components/mockups/ScoreRing";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { panelId, tabId, Tabs } from "@/components/ui/Tabs";
import { assessment } from "@/lib/data/assessment";
import { interview, report } from "@/lib/data/evaluation";
import { bandFor, company, domains, persona, readiness, readinessDelta } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

type Week = "week0" | "week4";
const ID_PREFIX = "report";
const weekTabs = [
  { id: "week0" as const, label: "Week 0" },
  { id: "week4" as const, label: "Week 4" },
];
const evidenceIcons = [ClipboardCheck, PlayCircle, MessagesSquare];

/** Index counts between values in a fixed-width tabular span (text changes only, no layout shift). */
function Counter({ value }: { value: number }) {
  const reduced = useReducedMotion();
  const mv = useMotionValue(value);
  const rounded = useTransform(mv, (v) => Math.round(v));
  useEffect(() => {
    const controls = animate(mv, value, { duration: reduced ? 0 : 0.9, ease: [0.22, 1, 0.36, 1] });
    return () => controls.stop();
  }, [mv, value, reduced]);
  return <motion.span className="inline-block w-[2ch] text-right tabular-nums">{rounded}</motion.span>;
}

function Block({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <div>
      <p className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.14em] text-subtle uppercase">
        {icon}
        {title}
      </p>
      <div className="mt-1.5 text-[13.5px] leading-snug text-navy">{children}</div>
    </div>
  );
}

/** Strengths, growth area, evidence quote and recommendation for one period. */
function WeekNarrative({ verified }: { verified: boolean }) {
  const text = verified
    ? { strengths: report.strengths, growthArea: report.growthArea, recommendation: report.recommendation }
    : report.baseline;
  return (
    <>
      <div className="grid gap-4 border-t border-line pt-5 sm:grid-cols-2">
        <Block icon={<Sparkles className="size-3.5 text-accent" aria-hidden="true" />} title="Strengths">
          <ul className="space-y-1.5">
            {text.strengths.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </Block>
        <Block icon={<Lightbulb className="size-3.5 text-warn" aria-hidden="true" />} title="Growth area">
          {text.growthArea}
        </Block>
      </div>

      {verified ? (
        <figure className="border-l-2 border-accent pl-4">
          <blockquote className="font-serif text-[16px] leading-snug text-navy italic">
            &ldquo;{interview.transcript[2]}&rdquo;
          </blockquote>
          <figcaption className="mt-1.5 text-[11.5px] text-subtle">
            From the AI interview · scored for Judgment and Communication
          </figcaption>
        </figure>
      ) : (
        <figure className="border-l-2 border-line-strong pl-4">
          <blockquote className="text-[13.5px] leading-snug text-body">
            {assessment.privacyItems.missed} of {assessment.privacyItems.total} data-privacy items missed in the
            diagnostic, including question {assessment.question.number}.
          </blockquote>
          <figcaption className="mt-1.5 text-[11.5px] text-subtle">From the week-0 assessment</figcaption>
        </figure>
      )}

      <div
        className={cn(
          "flex items-center gap-2.5 rounded-[10px] px-4 py-3 text-[14px] font-semibold transition-colors duration-500",
          verified ? "bg-success-soft text-success" : "bg-soft text-navy",
        )}
      >
        {verified ? <BadgeCheck className="size-4.5 shrink-0" aria-hidden="true" /> : null}
        <span>
          <span className="font-medium opacity-70">Recommendation: </span>
          {text.recommendation}
        </span>
      </div>
    </>
  );
}

export function CandidateReport({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const [week, setWeek] = useState<Week>("week0");
  const touched = useRef(false);

  // First time the report is in view, play the journey: baseline → verified.
  useEffect(() => {
    if (!inView || touched.current) return;
    const id = window.setTimeout(() => {
      if (!touched.current) setWeek("week4");
    }, 900);
    return () => window.clearTimeout(id);
  }, [inView]);

  const choose = useCallback((next: Week) => {
    touched.current = true;
    setWeek(next);
  }, []);

  const verified = week === "week4";
  const score = verified ? readiness.week4 : readiness.week0;

  return (
    <div ref={ref} className={cn("flex flex-col rounded-card border border-line bg-white shadow-glow-lg", className)}>
      <div className="flex flex-wrap items-center gap-3 border-b border-line px-5 py-4 sm:px-6">
        <Avatar person={persona} size="md" className="ring-0" />
        <div className="min-w-0 flex-1 leading-tight">
          <p className="text-[15px] font-bold text-navy">{persona.name}</p>
          <p className="text-[12.5px] text-subtle">
            {report.title}
            <span className="hidden sm:inline"> · {company.name}</span>
          </p>
        </div>
        <Tabs
          idPrefix={ID_PREFIX}
          label="Report period"
          items={weekTabs}
          value={week}
          onChange={choose}
          variant="segmented"
        />
      </div>

      <div
        role="tabpanel"
        id={panelId(ID_PREFIX, week)}
        aria-labelledby={tabId(ID_PREFIX, week)}
        className="flex flex-1 flex-col gap-5 px-5 py-5 sm:px-6"
      >
        <div className="flex items-center gap-4">
          <div className="relative">
            <ScoreRing
              value={score}
              baseline={verified ? readiness.week0 : undefined}
              size={88}
              stroke={7}
              className="[&>span>span:first-child]:invisible"
            />
            {/* The ring's own number is hidden; this counter animates in its place. */}
            <span
              aria-hidden="true"
              className="absolute inset-0 flex items-center justify-center pb-2.5 font-display text-[26px] font-bold text-navy"
            >
              <Counter value={score} />
            </span>
          </div>
          <div className="min-w-0">
            <p className="text-[10.5px] font-bold tracking-[0.14em] text-subtle uppercase">Readiness index</p>
            <p className="mt-0.5 font-display text-[22px] font-bold text-navy">{bandFor(score)}</p>
            <div className="mt-1 flex flex-wrap items-center gap-1.5">
              {verified ? (
                <>
                  <Chip tone="success" icon={<TrendingUp className="size-3" aria-hidden="true" />}>
                    +{readinessDelta} since week 0
                  </Chip>
                  <Chip tone="accent">{readiness.cohortRank}</Chip>
                </>
              ) : (
                <Chip tone="warn">Baseline</Chip>
              )}
            </div>
          </div>
          <span className="sr-only">
            Readiness index {score}, {bandFor(score)}.
          </span>
        </div>

        <ul className="grid gap-x-6 gap-y-3 sm:grid-cols-2">
          {domains.map((d, i) => {
            const value = verified ? d.week4 : d.week0;
            return (
              <li key={d.id}>
                <div className="flex items-baseline justify-between gap-2 text-[12.5px]">
                  <span className="text-body">{d.label}</span>
                  <span className="font-bold text-navy tabular-nums">
                    {verified ? <span className="mr-1 font-medium text-subtle">{d.week0} →</span> : null}
                    {value}
                  </span>
                </div>
                <MeterBar
                  value={value}
                  baseline={verified ? d.week0 : undefined}
                  tone={value < 50 ? "warn" : "accent"}
                  height={6}
                  delay={i * 0.06}
                  className="mt-1.5"
                />
              </li>
            );
          })}
        </ul>

        {/* Both periods share one grid cell, so the card is always sized for the longer one: no layout shift on switch. */}
        <div className="grid">
          {([false, true] as const).map((isWeek4) => (
            <div
              key={String(isWeek4)}
              aria-hidden={isWeek4 !== verified}
              className={cn(
                "flex flex-col gap-5 transition-[opacity,visibility] duration-300 [grid-area:1/1]",
                isWeek4 === verified ? "visible opacity-100" : "invisible opacity-0",
              )}
            >
              <WeekNarrative verified={isWeek4} />
            </div>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <ul className="flex flex-wrap gap-2" aria-label="Evidence">
            {report.evidence.map((e, i) => {
              const Icon = evidenceIcons[i];
              return (
                <li
                  key={e.label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[12px] text-body"
                >
                  <Icon className="size-3.5 text-accent" aria-hidden="true" />
                  <span className="font-semibold text-navy">{e.label}</span> {e.detail}
                </li>
              );
            })}
          </ul>
          <p className="text-[11.5px] text-subtle tabular-nums">
            {verified ? (
              <>
                Certificate <span className="font-semibold text-navy">{report.certificateId}</span>
              </>
            ) : (
              "Baseline · not yet certified"
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
