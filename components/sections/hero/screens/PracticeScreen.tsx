import { Clock, Flag, Sparkles } from "lucide-react";
import { ChecklistItem } from "@/components/mockups/ChecklistItem";
import { Chip } from "@/components/ui/Chip";
import { copilotError, financeSandbox, formatCr, varianceRows, varianceTotals } from "@/lib/data/practice";
import { cn } from "@/lib/cn";

/** Hero screen 2: Ananya working in the finance sandbox, with the copilot's error flagged. */
export function PracticeScreen({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex h-full flex-col gap-2.5">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[8.5px] font-bold tracking-[0.16em] text-subtle uppercase">
            Sandbox · {financeSandbox.app}
          </p>
          <p className="mt-0.5 font-display text-[13px] font-bold text-navy">{financeSandbox.task}</p>
        </div>
        <Chip icon={<Clock className="size-2.5" aria-hidden="true" />}>{financeSandbox.timeLeft}</Chip>
      </div>

      <div className={cn("grid gap-2.5", !compact && "grid-cols-[1.3fr_1fr]")}>
        <div className="space-y-2">
          <table className="w-full overflow-hidden rounded-[8px] border border-line text-[10px] tabular-nums">
            <thead className="bg-soft text-[8.5px] tracking-wide text-subtle uppercase">
              <tr>
                <th className="px-2 py-1.5 text-left font-semibold">Region</th>
                <th className="px-2 py-1.5 text-right font-semibold">Plan</th>
                <th className="px-2 py-1.5 text-right font-semibold">Actual</th>
                <th className="px-2 py-1.5 text-right font-semibold">Var</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {varianceRows.map((row) => {
                const variance = row.actual - row.plan;
                const flagged = row.region === copilotError.region;
                return (
                  <tr key={row.region} className={cn("border-t border-line", flagged && "bg-danger-soft")}>
                    <td className="px-2 py-[5px] font-medium text-navy">{row.region}</td>
                    <td className="px-2 py-[5px] text-right text-body">{row.plan.toFixed(1)}</td>
                    <td className="px-2 py-[5px] text-right text-body">{row.actual.toFixed(1)}</td>
                    <td
                      className={cn(
                        "px-2 py-[5px] text-right font-semibold",
                        variance < 0 ? "text-danger" : "text-success",
                      )}
                    >
                      <span className="inline-flex items-center gap-1">
                        {flagged ? <Flag className="size-2.5" aria-hidden="true" /> : null}
                        {formatCr(variance)}
                      </span>
                    </td>
                  </tr>
                );
              })}
              <tr className="border-t border-line bg-soft font-semibold text-navy">
                <td className="px-2 py-[5px]">Total</td>
                <td className="px-2 py-[5px] text-right">{varianceTotals.plan.toFixed(1)}</td>
                <td className="px-2 py-[5px] text-right">{varianceTotals.actual.toFixed(1)}</td>
                <td className="px-2 py-[5px] text-right text-danger">
                  {formatCr(varianceTotals.actual - varianceTotals.plan)}
                </td>
              </tr>
            </tbody>
          </table>

          <div className="rounded-[8px] border border-accent/25 bg-soft-cyan px-2.5 py-2 text-[10px] leading-snug text-navy">
            <p className="flex items-center gap-1 text-[8.5px] font-bold tracking-wide text-accent-strong uppercase">
              <Sparkles className="size-2.5" aria-hidden="true" /> Copilot
            </p>
            <p className="mt-1">
              West missed plan by{" "}
              <span className="font-semibold text-danger line-through">₹{Math.abs(copilotError.copilotSaid)} Cr</span>{" "}
              <span className="font-semibold text-success">₹{Math.abs(copilotError.ledger)} Cr per ledger</span>
            </p>
          </div>
        </div>

        {compact ? null : (
          <div className="rounded-[10px] border border-line bg-white p-1.5">
            <p className="px-2 pt-1 pb-1.5 text-[8.5px] font-bold tracking-[0.14em] text-subtle uppercase">
              Your tasks · 3 of 4
            </p>
            <ul className="space-y-0.5">
              {financeSandbox.tasks.map((task) => (
                <ChecklistItem key={task.label} {...task} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
