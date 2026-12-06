import { ArrowRight, Check, ChevronLeft, ChevronRight, Clock, Sparkles, TriangleExclamationPoint } from "lucide-react";
import { MeterBar } from "@/components/mockups/MeterBar";
import { ScoreRing } from "@/components/mockups/ScoreRing";
import { Chip } from "@/components/ui/Chip";
import { assessment } from "@/lib/data/assessment";
import { bandFor, bands, domainById, domains, readiness, weakestDomain } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

/**
 * The regions of the S2 assessment mockup. Each is used twice: inside the
 * sticky desktop window (`dense`), and as its own card in the stacked mobile layout.
 */

interface PanelProps {
  dense?: boolean;
  className?: string;
}

const card = (dense: boolean) => cn("rounded-card border border-line bg-white", dense ? "p-3.5" : "p-4");
const eyebrow = "text-[10px] font-bold tracking-[0.16em] text-subtle uppercase";

export function QuestionPanel({ dense = false, className }: PanelProps) {
  const q = assessment.question;
  return (
    <div className={cn("flex h-full flex-col", className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className={eyebrow}>{assessment.title}</p>
          <p className="mt-1 font-display text-[15px] font-bold text-navy">
            Question {q.number} <span className="font-semibold text-subtle">of {assessment.totalQuestions}</span>
          </p>
        </div>
        <Chip icon={<Clock className="size-3" aria-hidden="true" />}>{assessment.timeLeft}</Chip>
      </div>
      <MeterBar value={(q.number / assessment.totalQuestions) * 100} height={4} className="mt-3" />

      <div className={cn("flex flex-wrap gap-1.5", dense ? "mt-3.5" : "mt-4")}>
        <Chip tone="warn">{domainById[q.domainId].label}</Chip>
        <Chip>{q.type}</Chip>
      </div>
      <p className={cn("mt-3 leading-[1.6] font-medium text-navy", dense ? "text-[12.5px]" : "text-[13px]")}>
        {q.prompt}
      </p>
      <ul className={cn("mt-3.5", dense ? "space-y-1.5" : "space-y-2")}>
        {q.options.map((option, i) => {
          const selected = i === q.selectedIndex;
          return (
            <li
              key={option}
              className={cn(
                "flex items-center gap-2.5 rounded-[9px] border px-2.5 leading-snug",
                dense ? "py-1.5 text-[11.5px]" : "py-2 text-[12px]",
                selected ? "border-accent bg-soft-cyan font-semibold text-navy" : "border-line bg-white text-body",
              )}
            >
              <span
                className={cn(
                  "flex size-5 shrink-0 items-center justify-center rounded-full text-[9px] font-bold",
                  selected ? "bg-accent-strong text-white" : "bg-soft text-subtle",
                )}
              >
                {String.fromCharCode(65 + i)}
              </span>
              {option}
            </li>
          );
        })}
      </ul>
      <div className="mt-auto" />
      <div className={cn("pt-4", dense && "[@media(max-height:820px)]:hidden")}>
        <div className="flex items-center justify-between text-[10px] font-medium text-subtle">
          <span>Question map</span>
          <span className="tabular-nums">
            {assessment.answered} / {assessment.totalQuestions}
          </span>
        </div>
        <div className="mt-1.5 grid grid-cols-20 gap-[3px]">
          {Array.from({ length: assessment.totalQuestions }, (_, i) => (
            <span
              key={i}
              className={cn(
                "aspect-square rounded-[2px]",
                i < assessment.answered
                  ? "bg-accent/70"
                  : i === q.number - 1
                    ? "bg-white ring-[1.5px] ring-accent ring-inset"
                    : "bg-soft",
              )}
            />
          ))}
        </div>
      </div>
      <div className="flex items-center justify-between pt-3.5 text-[11px] font-semibold">
        <span className="inline-flex items-center gap-1 text-subtle">
          <ChevronLeft className="size-3.5" aria-hidden="true" /> Previous
        </span>
        <span className="inline-flex items-center gap-1 rounded-[8px] bg-navy px-3 py-1.5 text-white">
          Next <ChevronRight className="size-3.5" aria-hidden="true" />
        </span>
      </div>
    </div>
  );
}

export function ScoreCard({ dense = false, className }: PanelProps) {
  const value = readiness.week0;
  const band = bandFor(value);
  return (
    <div className={cn(card(dense), className)}>
      <div className="flex items-center justify-between">
        <p className={eyebrow}>Readiness index</p>
        <Chip tone="warn">Week 0</Chip>
      </div>
      <div className={cn("flex items-center gap-3.5", dense ? "mt-2.5" : "mt-3")}>
        <ScoreRing value={value} size={dense ? 64 : 72} stroke={6} />
        <div>
          <p className="font-display text-[17px] font-bold text-navy">{band}</p>
          <p className="mt-0.5 text-[11px] leading-snug text-body">Updates live as Ananya answers</p>
        </div>
      </div>
      {/* Band scale with a marker at her score. */}
      <div className={dense ? "mt-3" : "mt-4"}>
        <div className="relative flex h-1.5 gap-0.5">
          {bands.map((b) => (
            <span
              key={b.label}
              title={b.label}
              className={cn("h-full rounded-full", b.label === band ? "bg-warn" : "bg-soft")}
              style={{ width: `${b.to - b.from}%` }}
            />
          ))}
          <span
            className="absolute -top-1 size-3.5 -translate-x-1/2 rounded-full border-2 border-white bg-navy shadow-xs"
            style={{ left: `${value}%` }}
          />
        </div>
        <div className="mt-1.5 flex justify-between text-[9.5px] font-medium text-subtle">
          <span>{bands[0].label}</span>
          <span>{bands[bands.length - 1].label}</span>
        </div>
      </div>
    </div>
  );
}

export function BreakdownCard({ active = true, dense = false, className }: PanelProps & { active?: boolean }) {
  return (
    <div className={cn(card(dense), className)}>
      <p className={eyebrow}>Competency breakdown</p>
      <ul className={cn(dense ? "mt-2.5 space-y-2" : "mt-3 space-y-2.5")}>
        {domains.map((d, i) => {
          const gap = d.id === weakestDomain.id;
          return (
            <li key={d.id}>
              <div className="flex items-baseline justify-between gap-2 text-[11px]">
                <span className={cn("font-medium", gap ? "text-navy" : "text-body")}>{d.label}</span>
                <span className={cn("font-bold tabular-nums", gap ? "text-warn" : "text-navy")}>{d.week0}</span>
              </div>
              <MeterBar
                value={d.week0}
                tone={gap ? "warn" : "accent"}
                height={5}
                active={active}
                delay={i * 0.08}
                className="mt-1"
              />
              {gap ? (
                <p className="mt-1 text-[10px] font-medium text-warn">
                  Missed {assessment.privacyItems.missed} of {assessment.privacyItems.total} data-privacy items
                </p>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function FeedbackCard({ dense = false, className }: PanelProps) {
  const f = assessment.feedbackPreview;
  return (
    <div className={cn(card(dense), className)}>
      <div className="flex items-center gap-2">
        <span className="flex size-5 items-center justify-center rounded-full bg-accent-strong text-white">
          <Sparkles className="size-3" aria-hidden="true" />
        </span>
        <p className="text-[12px] font-bold text-navy">AI evaluation</p>
        <span className="ml-auto text-[10px] text-subtle">Preview</span>
      </div>
      <ul className={cn("space-y-2 leading-snug", dense ? "mt-2.5 text-[11px]" : "mt-3 text-[11.5px]")}>
        <li className="flex gap-2">
          <Check className="mt-0.5 size-3.5 shrink-0 text-success" aria-hidden="true" />
          <span className="text-navy">{f.strength}</span>
        </li>
        <li className="flex gap-2">
          <TriangleExclamationPoint className="mt-0.5 size-3.5 shrink-0 text-warn" aria-hidden="true" />
          <span className="text-navy">{f.gap}</span>
        </li>
      </ul>
      <div
        className={cn(
          "flex flex-wrap items-center gap-x-2 gap-y-1.5 border-t border-line text-[11px]",
          dense ? "mt-2.5 pt-2.5" : "mt-3 pt-3",
        )}
      >
        <span className="text-subtle">Recommended next</span>
        <Chip tone="accent" icon={<ArrowRight className="size-3" aria-hidden="true" />}>
          {f.recommendation}
        </Chip>
      </div>
    </div>
  );
}
