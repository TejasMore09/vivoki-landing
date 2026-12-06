"use client";

import { Check } from "lucide-react";
import { motion, type Variants } from "motion/react";
import { learningPath } from "@/lib/data/learning";
import { bandFor, persona, readiness, stages } from "@/lib/data/persona";
import { copilotError } from "@/lib/data/practice";

const recap: Record<(typeof stages)[number]["id"], { value: string; caption: string }> = {
  assess: { value: String(readiness.week0), caption: `Baseline · ${bandFor(readiness.week0)}` },
  practice: { value: "1", caption: `AI error caught · ₹${copilotError.gap} Cr` },
  learn: { value: String(learningPath.modules.length), caption: "Modules, built from her gaps" },
  evaluate: { value: String(readiness.week4), caption: `Verified · ${bandFor(readiness.week4)}` },
};

const STEP = 0.45;

const list: Variants = {
  dim: {},
  lit: { transition: { staggerChildren: STEP, delayChildren: 0.2 } },
};

/** Each chip fades up from dim; the lit ring and check are separate layers so only opacity/transform animate. */
const chip: Variants = {
  dim: { opacity: 0.4 },
  lit: { opacity: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
};

const ring: Variants = {
  dim: { opacity: 0 },
  lit: { opacity: 1, transition: { duration: 0.5 } },
};

const tick: Variants = {
  dim: { opacity: 0, scale: 0.4 },
  lit: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 420, damping: 22, delay: 0.15 } },
};

const track: Variants = {
  dim: { scaleX: 0 },
  lit: { scaleX: 1, transition: { duration: STEP * 3 + 0.3, delay: 0.2, ease: "linear" } },
};

export function RecapStrip() {
  const firstName = persona.name.split(" ")[0];

  return (
    <motion.div initial="dim" whileInView="lit" viewport={{ once: true, amount: 0.6 }} className="relative">
      <p className="mb-4 text-center text-xs font-semibold tracking-[0.18em] text-white/50 uppercase">
        {firstName}&apos;s four weeks on Vivoki
      </p>

      <div className="relative">
        {/* Connecting track behind the chips (desktop only). */}
        <div aria-hidden="true" className="absolute inset-x-[12.5%] top-1/2 hidden h-px bg-white/15 lg:block">
          <motion.div variants={track} className="h-full origin-left bg-accent" />
        </div>

        <motion.ol variants={list} className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {stages.map((stage) => {
            const item = recap[stage.id];
            const final = stage.id === "evaluate";
            return (
              <motion.li
                key={stage.id}
                variants={chip}
                className="relative rounded-card border border-white/10 bg-app px-4 py-4 sm:px-5"
              >
                <motion.span
                  aria-hidden="true"
                  variants={ring}
                  className={
                    final
                      ? "pointer-events-none absolute inset-0 rounded-card bg-accent/15 shadow-glow ring-1 ring-accent"
                      : "pointer-events-none absolute inset-0 rounded-card bg-white/[0.03] ring-1 ring-accent/50"
                  }
                />
                <div className="relative flex items-center justify-between gap-2">
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-white/55 uppercase">
                    <span className="text-[#7cc0f7]">{stage.number}</span> {stage.label}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    variants={tick}
                    className="grid size-5 place-items-center rounded-full bg-accent-strong text-white"
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </motion.span>
                </div>
                <p className="relative mt-3 font-display text-[28px] leading-none font-bold text-white tabular-nums sm:text-[32px]">
                  {item.value}
                </p>
                <p className="relative mt-2 text-[13px] leading-snug text-white/65">{item.caption}</p>
              </motion.li>
            );
          })}
        </motion.ol>
      </div>
    </motion.div>
  );
}
