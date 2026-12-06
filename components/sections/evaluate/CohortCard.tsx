"use client";

import { Building } from "lucide-react";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { cohort, cohortReadyPct } from "@/lib/data/evaluation";
import { company, persona } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

/** Organization lens: the same evidence rolled up across a team. */
export function CohortCard({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });

  return (
    <div ref={ref} className={cn("rounded-card border border-line bg-white p-5 shadow-card sm:p-6", className)}>
      <div className="flex items-center justify-between gap-3">
        <p className="inline-flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.14em] text-subtle uppercase">
          <Building className="size-3.5" aria-hidden="true" /> {company.name} · Organization view
        </p>
      </div>
      <div className="mt-3 flex items-end justify-between gap-4">
        <div>
          <p className="text-[15px] font-bold text-navy">{cohort.name}</p>
          <p className="text-[12.5px] text-subtle">{cohort.size} analysts · week 4</p>
        </div>
        <p className="text-right leading-none">
          <span className="font-display text-[34px] font-bold text-navy tabular-nums">{cohortReadyPct}%</span>
          <span className="ml-1 text-[13px] font-semibold text-accent-strong">ready</span>
        </p>
      </div>

      {/* Stacked bar: segment widths are static; the whole bar grows in with scaleX. */}
      <motion.div
        aria-hidden="true"
        className="mt-4 flex h-3 origin-left gap-0.5 overflow-hidden rounded-full"
        initial={false}
        animate={{ scaleX: inView ? 1 : 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        {cohort.segments.map((s) => (
          <span
            key={s.label}
            className={cn("h-full", s.className)}
            style={{ width: `${(s.count / cohort.size) * 100}%` }}
          />
        ))}
      </motion.div>

      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[12.5px]">
        {cohort.segments.map((s) => (
          <li key={s.label} className="inline-flex items-center gap-1.5 text-body">
            <span className={cn("size-2.5 rounded-full", s.className)} aria-hidden="true" />
            {s.label} <span className="font-semibold text-navy tabular-nums">{s.count}</span>
          </li>
        ))}
        <li className="inline-flex items-center gap-1.5 text-body">
          <span className="font-semibold text-accent-strong">{persona.firstName}</span> is in Ready
        </li>
      </ul>
    </div>
  );
}
