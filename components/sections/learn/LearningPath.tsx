"use client";

import { Check, ClipboardCheck, Flag, Lock, Play, Route } from "lucide-react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { MeterBar } from "@/components/mockups/MeterBar";
import { Chip } from "@/components/ui/Chip";
import { assessment } from "@/lib/data/assessment";
import { learningPath } from "@/lib/data/learning";
import { copilotError } from "@/lib/data/practice";
import { domainById, weakestDomain } from "@/lib/data/persona";
import type { LearningModule } from "@/lib/types";
import { cn } from "@/lib/cn";

const modules = learningPath.modules;
const currentIndex = modules.findIndex((m) => m.status === "in-progress");
/**
 * How far the rail fills, in "segments": up to the current module plus its
 * progress (module 2 at 60% → 1.6). The scroll draws her real progress, no further.
 */
const MAX_FILL = currentIndex + (modules[currentIndex]?.progress ?? 0) / 100;
/** Where the path came from: one result from Assess and one from Practice, each feeding a week. */
const pathSources = [
  {
    stage: "Assess",
    icon: ClipboardCheck,
    text: `Missed ${assessment.privacyItems.missed} of ${assessment.privacyItems.total} data-privacy items`,
    week: modules[0].week,
  },
  {
    stage: "Practice",
    icon: Flag,
    text: `Caught a ₹${copilotError.gap} Cr Copilot error`,
    week: modules[currentIndex].week,
  },
];

const statusChip: Record<LearningModule["status"], { label: string; tone: "success" | "accent" | "neutral" }> = {
  complete: { label: "Complete", tone: "success" },
  "in-progress": { label: "In progress", tone: "accent" },
  next: { label: "Up next", tone: "neutral" },
  locked: { label: "Locked", tone: "neutral" },
};

function Node({ module, lit }: { module: LearningModule; lit: boolean }) {
  const reachedStatus = lit ? module.status : module.status === "locked" ? "locked" : "next";
  return (
    <span
      className={cn(
        "relative z-10 flex size-8 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-500",
        reachedStatus === "complete" && "border-success bg-success text-white",
        reachedStatus === "in-progress" && "border-accent bg-white text-accent",
        reachedStatus === "next" && "border-line-strong bg-white text-subtle",
        reachedStatus === "locked" && "border-line bg-soft text-subtle",
      )}
    >
      {reachedStatus === "complete" ? <Check className="size-4" strokeWidth={3} aria-hidden="true" /> : null}
      {reachedStatus === "in-progress" ? <Play className="size-3 fill-current" aria-hidden="true" /> : null}
      {reachedStatus === "next" ? (
        <span className="font-display text-[11px] font-bold tabular-nums">{module.week}</span>
      ) : null}
      {reachedStatus === "locked" ? <Lock className="size-3.5" aria-hidden="true" /> : null}
    </span>
  );
}

function Segment({ index, fill }: { index: number; fill: MotionValue<number> }) {
  const scaleY = useTransform(fill, (v) => Math.min(Math.max(v - index, 0), 1));
  return (
    <span
      aria-hidden="true"
      className="absolute top-[34px] bottom-0.5 left-[15px] w-0.5 overflow-hidden rounded-full bg-line"
    >
      <motion.span className="absolute inset-0 origin-top rounded-full bg-accent" style={{ scaleY }} />
    </span>
  );
}

export function LearningPath({ className }: { className?: string }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduced = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ["start 80%", "end 55%"] });
  // Starts at 0 on server and client alike; only scroll events move it, so hydration always matches.
  const fill = useMotionValue(0);
  const [reached, setReached] = useState(-1);
  // Driven by scroll position (fires for everyone as they scroll), so the first render matches the server.
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const v = reduced ? MAX_FILL : p * MAX_FILL;
    fill.set(v);
    const next = v <= 0.02 ? -1 : Math.min(Math.floor(v + 0.02), currentIndex);
    if (next !== reached) setReached(next);
  });

  const gap = domainById[weakestDomain.id];

  return (
    <div className={cn("flex flex-col rounded-card border border-line bg-white p-5 shadow-card sm:p-6", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.16em] text-accent-strong uppercase">
          <Route className="size-3.5" aria-hidden="true" /> Learning path
        </p>
        <Chip tone="warn">
          From gap: {gap.short} {gap.week0}
        </Chip>
      </div>
      <h3 className="mt-3 font-display text-xl font-bold text-navy">{learningPath.title}</h3>
      <p className="mt-1 text-sm text-body">
        {learningPath.weeks} weeks · {learningPath.source.toLowerCase()}
      </p>

      <ol ref={listRef} className="mt-6">
        {modules.map((m, i) => {
          const status = statusChip[m.status];
          const lit = reached >= i;
          return (
            <li key={m.title} className="relative flex gap-4 pb-6 last:pb-0">
              {i < modules.length - 1 ? <Segment index={i} fill={fill} /> : null}
              <Node module={m} lit={lit} />
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-[11px] font-semibold text-subtle">Week {m.week}</span>
                  <Chip tone={lit ? status.tone : "neutral"}>
                    {m.status === "in-progress" ? `${m.progress}%` : status.label}
                  </Chip>
                </div>
                <p
                  className={cn(
                    "mt-1 text-[15px] leading-snug font-semibold",
                    m.status === "locked" ? "text-body" : "text-navy",
                  )}
                >
                  {m.title}
                </p>
                <p className="mt-0.5 text-[13px] text-subtle">
                  {domainById[m.domainId].label} · {m.lessons} lessons
                </p>
                {m.status === "in-progress" ? (
                  <MeterBar value={m.progress} height={5} active={lit} className="mt-2.5 max-w-60" />
                ) : null}
              </div>
            </li>
          );
        })}
      </ol>

      {/* Wide screens only, where the tutor window beside this card is taller: shows where the path came from. */}
      <div className="mt-5 hidden rounded-[10px] border border-line px-3.5 py-3 xl:block">
        <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Built from her results</p>
        <ul className="mt-2 space-y-1.5">
          {pathSources.map((source) => (
            <li key={source.stage} className="flex items-center gap-2.5 text-[13px]">
              <source.icon className="size-3.5 shrink-0 text-accent-strong" aria-hidden="true" />
              <span className="w-[58px] shrink-0 font-semibold text-navy">{source.stage}</span>
              <span className="min-w-0 truncate text-body">{source.text}</span>
              <span className="ml-auto shrink-0 text-xs text-subtle">→ Week {source.week}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-auto pt-5">
        <div className="flex items-center justify-between gap-3 rounded-[10px] bg-soft px-4 py-3 text-[13px]">
          <span className="text-body">Target by week {learningPath.weeks}</span>
          <span className="font-semibold text-navy tabular-nums">
            {gap.short} {gap.week0} <span className="text-subtle">→</span>{" "}
            <span className="text-success">{gap.week4}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
