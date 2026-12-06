import { Clock } from "lucide-react";
import { MeterBar } from "@/components/mockups/MeterBar";
import { Chip } from "@/components/ui/Chip";
import { assessment } from "@/lib/data/assessment";
import { domainById } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

/** Hero screen 1: an assessment in progress (question 14 of 40). */
export function AssessScreen({ compact = false }: { compact?: boolean }) {
  const q = assessment.question;
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">{assessment.title}</p>
          <p className="mt-0.5 font-display text-[13px] font-bold text-navy">
            Question {q.number} <span className="font-semibold text-subtle">of {assessment.totalQuestions}</span>
          </p>
        </div>
        <Chip icon={<Clock className="size-2.5" aria-hidden="true" />}>{assessment.timeLeft}</Chip>
      </div>
      {/* On phones the progress bar is dropped so all four answers fit the window. */}
      {compact ? null : <MeterBar value={(q.number / assessment.totalQuestions) * 100} height={4} />}

      <div className="rounded-[10px] border border-line bg-white p-3 shadow-xs">
        <div className="flex flex-wrap gap-1.5">
          <Chip tone="warn">{domainById[q.domainId].label}</Chip>
          <Chip>{q.type}</Chip>
        </div>
        <p className="mt-2 text-[11px] leading-[1.55] font-medium text-navy">{q.prompt}</p>
        <ul className="mt-2.5 space-y-1.5">
          {q.options.map((option, i) => {
            const selected = i === q.selectedIndex;
            return (
              <li
                key={option}
                className={cn(
                  "flex items-center gap-2 rounded-[8px] border px-2 py-[5px] text-[10px] leading-snug",
                  selected ? "border-accent bg-soft-cyan font-semibold text-navy" : "border-line text-body",
                )}
              >
                <span
                  className={cn(
                    "flex size-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold",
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
      </div>
    </div>
  );
}
