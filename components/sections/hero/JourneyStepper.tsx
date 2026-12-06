"use client";

import { motion } from "motion/react";
import { stages } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

interface JourneyStepperProps {
  activeIndex: number;
  onSelect: (index: number) => void;
  /** When true, the active step's bar fills over `interval` ms (auto-play timer). */
  running: boolean;
  interval: number;
  compact?: boolean;
  className?: string;
}

/**
 * Assess → Practice → Learn → Evaluate. Each step is a button that switches the
 * product composition; the active bar doubles as the auto-play progress timer.
 */
export function JourneyStepper({
  activeIndex,
  onSelect,
  running,
  interval,
  compact = false,
  className,
}: JourneyStepperProps) {
  return (
    <div role="group" aria-label="Platform journey" className={cn("grid grid-cols-4 gap-2 sm:gap-3", className)}>
      {stages.map((stage, i) => {
        const isActive = i === activeIndex;
        const isDone = i < activeIndex;
        return (
          <button
            key={stage.id}
            type="button"
            aria-pressed={isActive}
            aria-label={`${stage.label}: ${stage.verb}`}
            onClick={() => onSelect(i)}
            className={cn(
              "group flex flex-col items-stretch justify-start rounded-btn text-left transition-colors duration-200",
              compact ? "px-1 py-1.5" : "px-1.5 py-2 hover:bg-white/70",
            )}
          >
            <span
              className={cn(
                "block font-display text-[10px] font-bold tabular-nums transition-colors",
                isActive ? "text-accent-strong" : "text-subtle group-hover:text-accent-strong",
              )}
            >
              {stage.number}
            </span>
            <span
              className={cn(
                "block font-semibold transition-colors",
                compact ? "text-[13px]" : "text-[15px]",
                isActive ? "text-navy" : "text-body group-hover:text-navy",
              )}
            >
              {stage.label}
            </span>
            {compact ? null : (
              <span className="mt-0.5 hidden flex-1 text-xs leading-snug text-subtle xl:block">{stage.verb}</span>
            )}
            <span className="relative mt-2.5 block h-[3px] shrink-0 overflow-hidden rounded-full bg-line">
              <motion.span
                key={`${i}-${activeIndex}-${running}`}
                className={cn("absolute inset-0 origin-left rounded-full", isDone ? "bg-accent/35" : "bg-accent")}
                initial={{ scaleX: isActive && running ? 0 : isDone || isActive ? 1 : 0 }}
                animate={{ scaleX: isDone || isActive ? 1 : 0 }}
                transition={{ duration: isActive && running ? interval / 1000 : 0.3, ease: "linear" }}
              />
            </span>
          </button>
        );
      })}
    </div>
  );
}
