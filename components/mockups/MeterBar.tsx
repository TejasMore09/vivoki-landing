"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

interface MeterBarProps {
  value: number;
  /** Earlier score shown as a thin marker. */
  baseline?: number;
  tone?: "accent" | "warn" | "success" | "navy" | "light";
  track?: "light" | "dark";
  height?: number;
  /** When false the bar sits at 0 (used for in-view reveals). */
  active?: boolean;
  delay?: number;
  className?: string;
}

const fills = {
  accent: "bg-accent",
  warn: "bg-warn",
  success: "bg-success",
  navy: "bg-navy",
  light: "bg-[#7cc0f7]",
} as const;

/** Horizontal meter. The fill grows with scaleX (transform only, no width animation). */
export function MeterBar({
  value,
  baseline,
  tone = "accent",
  track = "light",
  height = 6,
  active = true,
  delay = 0,
  className,
}: MeterBarProps) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden rounded-full",
        track === "dark" ? "bg-white/10" : "bg-soft",
        className,
      )}
      style={{ height }}
    >
      <motion.div
        className={cn("absolute inset-0 origin-left rounded-full", fills[tone])}
        initial={false}
        animate={{ scaleX: active ? value / 100 : 0 }}
        transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      />
      {baseline !== undefined ? (
        <span
          aria-hidden="true"
          className={cn("absolute top-0 bottom-0 w-0.5 rounded-full", track === "dark" ? "bg-white/60" : "bg-navy/40")}
          style={{ left: `calc(${baseline}% - 1px)` }}
        />
      ) : null}
    </div>
  );
}
