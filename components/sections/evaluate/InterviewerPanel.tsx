"use client";

import { Check, Mic } from "lucide-react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { Waveform } from "@/components/mockups/Waveform";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Avatar } from "@/components/ui/Avatar";
import { interview } from "@/lib/data/evaluation";
import { persona } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

const LINE_MS = 1400;
const lines = interview.transcript;

/**
 * The AI interviewer. On desktop, Ananya's answer appears line by line and
 * competencies light up as she shows them. On tablets and phones the panel is
 * tall and scrolled past quickly, so it settles on the full transcript and all
 * lit chips just before it enters the viewport: never an empty dark block.
 */
export function InterviewerPanel({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "0px 0px -20% 0px" });
  const approaching = useInView(ref, { margin: "0px 0px 240px 0px" });
  const desktop = useMediaQuery("(min-width: 1024px)");
  const reduced = useReducedMotion();
  const [revealed, setRevealed] = useState(0);
  const instant = reduced || !desktop;

  useEffect(() => {
    if (revealed >= lines.length) return;
    if (instant ? !approaching : !inView) return;
    const id = window.setTimeout(
      () => setRevealed(instant ? lines.length : revealed + 1),
      instant ? 0 : revealed === 0 ? 500 : LINE_MS,
    );
    return () => window.clearTimeout(id);
  }, [inView, approaching, instant, revealed]);

  const speaking = inView && revealed < lines.length;

  return (
    <div ref={ref} aria-hidden="true" className={cn("select-none", className)}>
      <AppWindow
        tone="dark"
        title={<>Vivoki Interview · {interview.title}</>}
        bodyClassName="bg-app bg-dots-dark"
        className="h-full"
      >
        <div className="flex h-full flex-col p-5 sm:p-6">
          <div className="flex items-center gap-3">
            <span className="relative flex size-11 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-cyan shadow-glow">
              <span className="size-3.5 rounded-full bg-white/90" />
            </span>
            <div className="min-w-0 leading-tight">
              <p className="text-[13px] font-bold text-white">AI Interviewer</p>
              <p className="text-[11.5px] text-white/50">
                Question {interview.questionNumber} of {interview.totalQuestions} · {interview.elapsed}
              </p>
            </div>
            <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-danger/15 px-2 py-0.5 text-[10.5px] font-semibold text-[#ff9b9b]">
              <span className="size-1.5 rounded-full bg-[#ff6159]" /> Recording
            </span>
          </div>

          <p className="mt-5 font-serif text-[19px] leading-snug text-white sm:text-[21px]">
            &ldquo;{interview.question}&rdquo;
          </p>

          <div className="mt-6 flex items-center gap-2.5">
            <Avatar person={persona} size="sm" className="ring-0" />
            <span className="text-[12px] font-semibold text-white/80">
              {speaking ? `${persona.firstName} is answering` : `${persona.firstName}'s answer`}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#7cc0f7]">
              <Mic className="size-3.5" aria-hidden="true" />
              <Waveform playing={speaking} height={18} />
            </span>
          </div>

          {/* Lines keep their space while hidden, so revealing them never shifts layout. */}
          <ol className="mt-3 space-y-2">
            {lines.map((line, i) => (
              <motion.li
                key={line}
                className="rounded-[10px] border border-white/8 bg-white/6 px-3.5 py-2.5 text-[13px] leading-relaxed text-white/85"
                initial={false}
                animate={i < revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
                transition={{ duration: 0.5 }}
              >
                {line}
              </motion.li>
            ))}
          </ol>

          <div className="mt-auto pt-5">
            <p className="text-[10px] font-bold tracking-[0.16em] text-white/60 uppercase">Competencies observed</p>
            <ul className="mt-2 flex flex-wrap gap-2">
              {interview.competencies.map((c) => {
                const lit = revealed > c.lineIndex;
                return (
                  <li
                    key={c.label}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[12px] font-semibold transition-colors duration-500",
                      lit ? "border-accent/60 bg-accent/20 text-white" : "border-white/10 bg-white/4 text-white/60",
                    )}
                  >
                    <Check
                      className={cn("size-3.5 transition-opacity duration-500", lit ? "opacity-100" : "opacity-0")}
                      aria-hidden="true"
                    />
                    {c.label}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </AppWindow>
    </div>
  );
}
