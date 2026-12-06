"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/cn";

/** Fixed bar heights (0–1) so the waveform is identical on server and client. */
const BARS = [0.35, 0.7, 0.5, 0.95, 0.65, 0.4, 0.85, 0.55, 0.75, 0.3, 0.6, 0.45];

interface WaveformProps {
  playing?: boolean;
  height?: number;
  barClassName?: string;
  className?: string;
}

/** Voice waveform for the AI Interviewer. Bars pulse with scaleY (transform only). */
export function Waveform({ playing = true, height = 28, barClassName, className }: WaveformProps) {
  return (
    <div className={cn("flex items-center gap-[3px]", className)} style={{ height }} aria-hidden="true">
      {BARS.map((h, i) => (
        <motion.span
          key={i}
          className={cn("block h-full w-[3px] origin-center rounded-full bg-[#7cc0f7]", barClassName)}
          initial={false}
          animate={playing ? { scaleY: [h, h * 0.35, h] } : { scaleY: h * 0.5 }}
          transition={
            playing
              ? { duration: 0.9 + (i % 4) * 0.15, repeat: Infinity, ease: "easeInOut", delay: (i % 5) * 0.08 }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}
