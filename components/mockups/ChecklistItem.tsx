import { Check } from "lucide-react";
import type { TaskStatus } from "@/lib/types";
import { cn } from "@/lib/cn";

interface ChecklistItemProps {
  label: string;
  status: TaskStatus;
  note?: string;
  className?: string;
}

/** One task in a sandbox checklist: done, in progress, or still to do. */
export function ChecklistItem({ label, status, note, className }: ChecklistItemProps) {
  return (
    <li
      className={cn(
        "flex items-start gap-2 rounded-[8px] px-2 py-1.5 transition-colors duration-300",
        status === "active" && "bg-soft-cyan",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "mt-px flex size-4 shrink-0 items-center justify-center rounded-full border transition-colors duration-300",
          status === "done" && "border-success bg-success text-white",
          status === "active" && "border-accent bg-white",
          status === "todo" && "border-line-strong bg-white",
        )}
      >
        {status === "done" ? <Check className="size-2.5" strokeWidth={3.5} /> : null}
        {status === "active" ? <span className="size-1.5 rounded-full bg-accent" /> : null}
      </span>
      <span className="min-w-0">
        <span
          className={cn(
            "block text-[11px] leading-snug font-medium",
            status === "done" ? "text-body line-through decoration-body/40" : "text-navy",
          )}
        >
          {label}
        </span>
        {note ? (
          <span className="mt-0.5 block text-[10px] leading-snug font-medium text-accent-strong">{note}</span>
        ) : null}
      </span>
    </li>
  );
}
