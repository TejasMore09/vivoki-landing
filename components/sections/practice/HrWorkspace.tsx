import { Flag, Sparkles, TriangleExclamationPoint, Users } from "lucide-react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { MeterBar } from "@/components/mockups/MeterBar";
import { Chip } from "@/components/ui/Chip";
import { cast } from "@/lib/data/persona";
import { hrWorkspace } from "@/lib/data/practice";
import { cn } from "@/lib/cn";
import { ToolMenuBar, VivokiTaskPanel } from "./SandboxParts";

const ranked = [...hrWorkspace.candidates].sort((a, b) => b.score - a.score);

function Shortlist() {
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-white">
      <div className="flex items-center justify-between gap-2 border-b border-line px-3 py-2">
        <div>
          <p className="text-[12px] font-bold text-navy">AI-ranked shortlist</p>
          <p className="text-[10.5px] text-subtle">{hrWorkspace.role}</p>
        </div>
        <Chip tone="accent" icon={<Sparkles className="size-3" aria-hidden="true" />}>
          Ranked by ScreenAI
        </Chip>
      </div>
      <ul>
        {ranked.map((c, i) => (
          <li
            key={c.name}
            className={cn(
              "grid grid-cols-[20px_28px_minmax(0,1fr)_88px] items-center gap-2.5 border-t border-line px-3 py-2 first:border-t-0 sm:grid-cols-[20px_28px_minmax(0,1fr)_120px]",
              c.flag && "bg-warn-soft/60",
            )}
          >
            <span className="text-center font-display text-[11px] font-bold text-subtle tabular-nums">{i + 1}</span>
            <span
              className={cn(
                "flex size-7 items-center justify-center rounded-full text-[9.5px] font-bold text-white",
                c.flag ? "bg-warn" : "bg-[#7c5cd6]/80",
              )}
            >
              {c.initials}
            </span>
            <div className="min-w-0">
              <p className="flex items-center gap-1.5 text-[12px] font-semibold text-navy">
                {c.name}
                {c.flag ? <Flag className="size-3 text-warn" aria-hidden="true" /> : null}
              </p>
              <p className="truncate text-[10.5px] text-subtle">{c.note}</p>
            </div>
            <div className="flex items-center gap-2">
              <MeterBar value={c.score} height={5} tone={c.flag ? "warn" : "accent"} />
              <span
                className={cn("w-6 text-right text-[12px] font-bold tabular-nums", c.flag ? "text-warn" : "text-navy")}
              >
                {c.score}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function RankingFactors() {
  return (
    <div className="rounded-[10px] border border-line bg-white p-3">
      <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">How the AI weighs candidates</p>
      <ul className="mt-2.5 space-y-2">
        {hrWorkspace.factors.map((f) => (
          <li key={f.label}>
            <div className="flex items-baseline justify-between text-[11px]">
              <span className={cn("font-medium", f.flag ? "text-warn" : "text-body")}>{f.label}</span>
              <span className={cn("font-bold tabular-nums", f.flag ? "text-warn" : "text-navy")}>{f.weight}%</span>
            </div>
            <MeterBar value={f.weight * 2} height={4} tone={f.flag ? "warn" : "navy"} className="mt-1" />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Finding() {
  const { candidate, points } = hrWorkspace.penalty;
  const scored = hrWorkspace.candidates.find((c) => c.name === candidate)?.score ?? 0;
  return (
    <div className="rounded-[10px] border border-warn/30 bg-warn-soft p-3">
      <p className="flex items-center gap-1.5 text-[11px] font-bold text-warn">
        <TriangleExclamationPoint className="size-3.5" aria-hidden="true" /> {cast.hr.firstName}&apos;s finding
      </p>
      <p className="mt-1.5 text-[11.5px] leading-snug text-navy">{hrWorkspace.finding}</p>
      <p className="mt-2 text-[10.5px] font-semibold text-body">
        {candidate} without the penalty: <span className="text-navy tabular-nums">{scored + points}</span>
      </p>
    </div>
  );
}

export function HrWorkspace() {
  return (
    <AppWindow
      title={<>{hrWorkspace.app} · Screening</>}
      className="lg:h-full"
      bodyClassName="flex flex-col lg:flex-row"
    >
      <div className="flex min-w-0 flex-1 flex-col bg-[#fafbfd]">
        <ToolMenuBar
          items={["Requisitions", "Candidates", "Interviews", "Reports"]}
          right={
            <span className="inline-flex items-center gap-1.5">
              <Users className="size-3.5" aria-hidden="true" /> 212 applicants
            </span>
          }
        />
        <div className="grid flex-1 gap-3 p-3 sm:p-4 md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <Shortlist />
          <div className="flex flex-col gap-3">
            <RankingFactors />
            <Finding />
          </div>
        </div>
      </div>
      <VivokiTaskPanel
        person={cast.hr}
        task={hrWorkspace.task}
        timeLeft={hrWorkspace.timeLeft}
        tasks={hrWorkspace.tasks}
        className="border-t border-line pb-4 lg:w-[280px] lg:shrink-0 lg:border-t-0 lg:border-l"
      />
    </AppWindow>
  );
}
