import { Hash, Scale } from "lucide-react";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { cast } from "@/lib/data/persona";
import { scenario } from "@/lib/data/practice";
import { cn } from "@/lib/cn";

/** A workplace interruption mid-task: the CFO wants the numbers now. */
export function ScenarioCard({ className }: { className?: string }) {
  const cfo = cast[scenario.from];
  return (
    <div className={cn("rounded-card border border-line bg-white shadow-glow-lg", className)}>
      <div className="flex items-center justify-between gap-2 border-b border-line px-4 py-2.5">
        <p className="text-[10px] font-bold tracking-[0.16em] text-accent-strong uppercase">Workplace scenario</p>
        <span className="inline-flex items-center gap-0.5 text-[10.5px] font-medium text-subtle">
          <Hash className="size-3" aria-hidden="true" />
          {scenario.channel.replace("#", "")}
        </span>
      </div>
      <div className="flex gap-2.5 px-4 pt-3">
        <Avatar person={cfo} size="sm" className="ring-0" />
        <div className="min-w-0">
          <p className="text-[12px]">
            <span className="font-semibold text-navy">{cfo.name}</span>{" "}
            <span className="text-subtle">
              {cfo.role} · {scenario.time}
            </span>
          </p>
          <p className="mt-0.5 text-[13px] leading-snug text-navy">{scenario.message}</p>
        </div>
      </div>
      <div className="px-4 pt-3.5 pb-4">
        <p className="text-[10.5px] font-semibold text-subtle">How do you respond?</p>
        <ul className="mt-2 space-y-1.5">
          {scenario.choices.map((choice, i) => {
            const selected = i === scenario.selectedIndex;
            return (
              <li
                key={choice}
                className={cn(
                  "flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-[11.5px] leading-snug",
                  selected ? "border-accent bg-soft-cyan font-semibold text-navy" : "border-line text-body",
                )}
              >
                <span
                  className={cn(
                    "size-3.5 shrink-0 rounded-full border-2",
                    selected ? "border-accent bg-accent shadow-[inset_0_0_0_2px_white]" : "border-line-strong",
                  )}
                />
                {choice}
              </li>
            );
          })}
        </ul>
        <Chip tone="navy" icon={<Scale className="size-3" aria-hidden="true" />} className="mt-3">
          Evaluates: {scenario.evaluates}
        </Chip>
      </div>
    </div>
  );
}
