import { BadgeCheck } from "lucide-react";
import { MeterBar } from "@/components/mockups/MeterBar";
import { ScoreRing } from "@/components/mockups/ScoreRing";
import { Waveform } from "@/components/mockups/Waveform";
import { Chip } from "@/components/ui/Chip";
import { interview, report } from "@/lib/data/evaluation";
import { bandFor, domains, readiness, readinessDelta } from "@/lib/data/persona";
import { cn } from "@/lib/cn";

/** Hero screen 4: the AI interview and the verified readiness report (62 → 81). */
export function EvaluateScreen({ compact = false, playing = true }: { compact?: boolean; playing?: boolean }) {
  return (
    <div className={cn("grid h-full gap-2.5", !compact && "grid-cols-[1fr_1.05fr]")}>
      {compact ? null : (
        <div className="flex flex-col gap-2 rounded-[10px] bg-app bg-dots-dark p-3 text-white">
          <div className="flex items-center justify-between">
            <p className="text-[8.5px] font-bold tracking-[0.16em] text-[#7cc0f7] uppercase">AI Interviewer</p>
            <span className="text-[8.5px] text-white/50 tabular-nums">
              Q{interview.questionNumber} of {interview.totalQuestions}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <span className="relative flex size-9 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-accent to-cyan shadow-glow">
              <span className="size-3 rounded-full bg-white/90" />
            </span>
            <Waveform playing={playing} height={22} />
          </div>
          <p className="text-[10px] leading-snug text-white/85">“{interview.question}”</p>
          <p className="rounded-[8px] bg-white/8 px-2 py-1.5 text-[9.5px] leading-snug text-white/70">
            <span className="font-semibold text-white">Ananya:</span> {interview.transcript[2]}
          </p>
          <div className="mt-auto flex flex-wrap gap-1">
            {interview.competencies.map((c) => (
              <Chip key={c.label} tone="dark">
                {c.label}
              </Chip>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2 rounded-[10px] border border-line bg-white p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[8.5px] font-bold tracking-[0.16em] text-subtle uppercase">{report.title}</p>
          <Chip tone="success" icon={<BadgeCheck className="size-2.5" aria-hidden="true" />}>
            Verified
          </Chip>
        </div>
        <div className="flex items-center gap-3">
          <ScoreRing value={readiness.week4} baseline={readiness.week0} size={58} stroke={5} />
          <div>
            <p className="font-display text-[14px] font-bold text-navy">{bandFor(readiness.week4)}</p>
            <p className="text-[9.5px] text-body">
              <span className="font-semibold text-success">+{readinessDelta}</span> since week 0 ({readiness.week0})
            </p>
          </div>
        </div>
        <ul className="space-y-1.5">
          {domains.map((d) => (
            <li key={d.id}>
              <div className="flex justify-between text-[9px]">
                <span className="text-body">{d.label}</span>
                <span className="font-bold text-navy tabular-nums">{d.week4}</span>
              </div>
              <MeterBar value={d.week4} baseline={d.week0} height={4} className="mt-0.5" />
            </li>
          ))}
        </ul>
        <p className="mt-auto rounded-[7px] bg-success-soft px-2 py-1 text-[9px] font-semibold text-success">
          {report.recommendation}
        </p>
      </div>
    </div>
  );
}
