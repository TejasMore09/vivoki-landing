import { Clock, Gauge } from "lucide-react";
import type { ReactNode } from "react";
import { ChecklistItem } from "@/components/mockups/ChecklistItem";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import type { Signal } from "@/lib/data/practice";
import type { Person, Task } from "@/lib/types";
import { cn } from "@/lib/cn";

/** A strip of menu labels so each tool reads as a real application. */
export function ToolMenuBar({
  items,
  tone = "light",
  right,
}: {
  items: string[];
  tone?: "light" | "dark";
  right?: ReactNode;
}) {
  const dark = tone === "dark";
  return (
    <div
      className={cn(
        "flex h-9 shrink-0 items-center gap-4 border-b px-4 text-[11px]",
        dark ? "border-app-line bg-app-raised text-white/55" : "border-line bg-white text-body",
      )}
    >
      {/* Narrow screens keep the first two menu items so the right-hand label never gets cut. */}
      {items.map((item, i) => (
        <span key={item} className={cn("whitespace-nowrap", i > 1 && "hidden sm:inline")}>
          {item}
        </span>
      ))}
      {right ? <span className="ml-auto shrink-0 whitespace-nowrap">{right}</span> : null}
    </div>
  );
}

interface VivokiTaskPanelProps {
  person: Person;
  task: string;
  timeLeft: string;
  tasks: readonly Task[];
  className?: string;
  children?: ReactNode;
}

/**
 * Vivoki's own panel docked beside every sandbox tool: who is being assessed,
 * the task brief, the timer and the checklist that is scored as they work.
 */
export function VivokiTaskPanel({ person, task, timeLeft, tasks, className, children }: VivokiTaskPanelProps) {
  const done = tasks.filter((t) => t.status === "done").length;
  const current = Math.min(done + 1, tasks.length);
  return (
    <div className={cn("flex flex-col bg-white", className)}>
      <div className="flex items-center gap-2 border-b border-line px-4 py-3">
        <span className="flex size-6 items-center justify-center rounded-[7px] bg-navy font-serif text-[13px] text-white">
          V
        </span>
        <span className="font-display text-[12px] font-bold text-navy">Vivoki sandbox</span>
        <Chip tone="accent" icon={<Gauge className="size-3" aria-hidden="true" />} className="ml-auto">
          Scored live
        </Chip>
      </div>
      <div className="px-4 pt-3.5">
        <div className="flex items-center gap-2.5">
          <Avatar person={person} size="sm" className="ring-0" />
          <div className="min-w-0 leading-tight">
            <p className="truncate text-[12px] font-semibold text-navy">{person.name}</p>
            <p className="truncate text-[10.5px] text-subtle">{person.role}</p>
          </div>
        </div>
        <div className="mt-3.5 flex items-center justify-between gap-2">
          <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Task brief</p>
          <Chip icon={<Clock className="size-3" aria-hidden="true" />}>{timeLeft}</Chip>
        </div>
        <p className="mt-1.5 font-display text-[14px] leading-snug font-bold text-navy">{task}</p>
        <p className="mt-1 text-[10.5px] text-subtle">
          Step {current} of {tasks.length}
        </p>
      </div>
      <ul className="mt-2.5 space-y-0.5 px-2.5">
        {tasks.map((t) => (
          <ChecklistItem key={t.label} {...t} />
        ))}
      </ul>
      {children}
    </div>
  );
}

/** "What Vivoki scores here": the behaviors the sandbox is watching for. */
export function SignalList({ signals, className }: { signals: readonly Signal[]; className?: string }) {
  return (
    <div className={className}>
      <p className="text-[11px] font-bold tracking-[0.2em] text-subtle uppercase">What Vivoki scores here</p>
      <ul className="mt-3 grid gap-3 sm:grid-cols-3">
        {signals.map((s, i) => (
          <li key={s.label} className="rounded-card border border-line bg-white px-4 py-3.5 shadow-xs">
            <p className="flex items-center gap-2 text-[13px] font-semibold text-navy">
              <span className="font-display text-[10px] font-bold text-accent-strong tabular-nums">0{i + 1}</span>
              {s.label}
            </p>
            <p className="mt-1 text-[13px] leading-snug text-body">{s.detail}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
