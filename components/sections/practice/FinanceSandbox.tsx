import { EyeOff, Flag, Send, Sparkles } from "lucide-react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { ChatBubble } from "@/components/mockups/ChatBubble";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { persona } from "@/lib/data/persona";
import { copilotError, financeSandbox, formatCr, varianceRows, varianceTotals } from "@/lib/data/practice";
import type { Task } from "@/lib/types";
import { cn } from "@/lib/cn";
import { ToolMenuBar, VivokiTaskPanel } from "./SandboxParts";

/**
 * Replay phases. The static page always renders FINAL; the ghost-cursor
 * replay steps through the earlier phases on desktop.
 *   0 start · 1 client column redacted · 2 Copilot answered · 3 West flagged · 4 CFO scenario
 */
export type FinancePhase = 0 | 1 | 2 | 3 | 4;
export const FINAL_PHASE: FinancePhase = 4;

const columns = ["A", "B", "C", "D", "E", "F", "G"];
const headers = ["Region", "Client", "Accounts", "Plan ₹Cr", "Actual ₹Cr", "Variance", "Note"];
/** Entry animation only while the replay runs; the resting state never fades in. */
const rise = "motion-safe:group-data-[live=true]/sandbox:animate-rise";

function tasksFor(phase: FinancePhase): Task[] {
  const all = financeSandbox.tasks;
  if (phase >= 3) return all;
  return all.map((t, i) => ({
    label: t.label,
    status: i < phase ? "done" : i === phase ? "active" : "todo",
  }));
}

/** "₹1.8 Cr" inside the copilot's answer gets the wavy error underline once flagged. */
function CopilotAnswer({ text, flagged }: { text: string; flagged: boolean }) {
  const wrong = `₹${Math.abs(copilotError.copilotSaid)} Cr`;
  const [before, after] = text.split(wrong);
  return (
    <>
      {before}
      <span
        className={cn(
          "rounded-[3px] px-0.5 font-semibold transition-colors duration-500",
          flagged && "bg-danger-soft text-danger underline decoration-danger decoration-wavy underline-offset-2",
        )}
      >
        {wrong}
      </span>
      {after}
    </>
  );
}

function Spreadsheet({ phase }: { phase: FinancePhase }) {
  const redacted = phase >= 1;
  const flagged = phase >= 3;
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-white">
      {/* Formula bar: the selected cell is the one Ananya flags. */}
      <div className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px]">
        <span className="rounded-[5px] border border-line px-1.5 py-0.5 font-semibold text-navy">F4</span>
        <span className="font-serif text-subtle italic">fx</span>
        <span className="font-mono text-[11px] text-navy">=E4-D4</span>
        {flagged ? (
          <span className={cn("ml-auto inline-flex items-center gap-1 font-semibold text-danger", rise)}>
            <Flag className="size-3" aria-hidden="true" /> Flagged by {persona.firstName}
          </span>
        ) : null}
      </div>
      <table className="w-full table-fixed text-[11.5px] tabular-nums">
        <colgroup>
          <col className="w-7" />
          <col className="w-[13%]" />
          <col className="w-[15%]" />
          <col className="w-[11%]" />
          <col className="w-[12%]" />
          <col className="w-[13%]" />
          <col className="w-[12%]" />
          <col />
        </colgroup>
        <thead>
          <tr className="bg-soft text-[10px] text-subtle">
            <th className="border-r border-line py-1 font-medium" />
            {columns.map((c) => (
              <th
                key={c}
                data-cursor={c === "B" ? "redact" : undefined}
                className={cn(
                  "border-r border-line py-1 font-medium transition-colors duration-500 last:border-r-0",
                  c === "F" && flagged && "bg-danger-soft text-danger",
                  c === "B" && redacted && "bg-success-soft text-success",
                )}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr className="border-t border-line bg-[#fbfcfe] text-[10.5px] font-semibold text-navy">
            <td className="border-r border-line bg-soft text-center text-[10px] font-medium text-subtle">1</td>
            {headers.map((h) => (
              <td key={h} className="truncate border-r border-line px-2 py-1.5 last:border-r-0">
                {h === "Client" && redacted ? (
                  <span className="inline-flex items-center gap-1">
                    {h} <EyeOff className="size-3 text-success" aria-hidden="true" />
                  </span>
                ) : (
                  h
                )}
              </td>
            ))}
          </tr>
          {varianceRows.map((row, i) => {
            const variance = row.actual - row.plan;
            const isWest = row.region === copilotError.region;
            return (
              <tr key={row.region} className="border-t border-line">
                <td className="border-r border-line bg-soft text-center text-[10px] text-subtle">{i + 2}</td>
                <td className="border-r border-line px-2 py-1.5 font-medium text-navy">{row.region}</td>
                <td className="truncate border-r border-line px-2 py-1.5 text-body">
                  {redacted ? (
                    <span className="block h-2.5 w-full max-w-16 rounded-[3px] bg-line-strong/70" />
                  ) : (
                    financeSandbox.clients[i]
                  )}
                </td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.accounts}</td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.plan.toFixed(1)}</td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.actual.toFixed(1)}</td>
                <td
                  data-cursor={isWest ? "flag" : undefined}
                  className={cn(
                    "border-r border-line px-2 py-1.5 text-right font-semibold transition-colors duration-500",
                    variance < 0 ? "text-danger" : "text-success",
                    isWest && flagged && "bg-danger-soft ring-2 ring-danger ring-inset",
                  )}
                >
                  {formatCr(variance)}
                </td>
                <td className="truncate px-2 py-1.5">
                  {isWest && flagged ? (
                    <span
                      className={cn("inline-flex items-center gap-1 text-[10.5px] font-semibold text-danger", rise)}
                    >
                      <Flag className="size-3 shrink-0" aria-hidden="true" />
                      Copilot said {formatCr(copilotError.copilotSaid)}
                    </span>
                  ) : null}
                </td>
              </tr>
            );
          })}
          <tr className="border-t border-line bg-soft font-semibold text-navy">
            <td className="border-r border-line text-center text-[10px] font-medium text-subtle">6</td>
            <td className="border-r border-line px-2 py-1.5">Total</td>
            <td className="border-r border-line" />
            <td className="border-r border-line px-2 py-1.5 text-right">
              {varianceRows.reduce((sum, r) => sum + r.accounts, 0)}
            </td>
            <td className="border-r border-line px-2 py-1.5 text-right">{varianceTotals.plan.toFixed(1)}</td>
            <td className="border-r border-line px-2 py-1.5 text-right">{varianceTotals.actual.toFixed(1)}</td>
            <td className="border-r border-line px-2 py-1.5 text-right text-danger">
              {formatCr(varianceTotals.actual - varianceTotals.plan)}
            </td>
            <td />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

/** Small screens: the same rows as a card list (always the final state). */
function RegionCards() {
  return (
    <ul className="space-y-2">
      {varianceRows.map((row) => {
        const variance = row.actual - row.plan;
        const flagged = row.region === copilotError.region;
        return (
          <li
            key={row.region}
            className={cn(
              "rounded-[10px] border bg-white px-3 py-2.5 text-[12px] tabular-nums",
              flagged ? "border-danger/40 bg-danger-soft/60" : "border-line",
            )}
          >
            <div className="flex items-center justify-between">
              <span className="font-semibold text-navy">{row.region}</span>
              <span className={cn("font-bold", variance < 0 ? "text-danger" : "text-success")}>
                {formatCr(variance)} Cr
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-body">
              Plan {row.plan.toFixed(1)} · Actual {row.actual.toFixed(1)}
            </p>
            {flagged ? (
              <p className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-danger">
                <Flag className="size-3" aria-hidden="true" /> Copilot said {formatCr(copilotError.copilotSaid)} Cr.
                Flagged.
              </p>
            ) : null}
          </li>
        );
      })}
    </ul>
  );
}

function CopilotPanel({ phase, typing }: { phase: FinancePhase; typing: boolean }) {
  const [prompt, answer] = financeSandbox.copilotThread;
  return (
    <div className="flex flex-col rounded-[10px] border border-accent/25 bg-white">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
        <span className="text-[11px] font-bold text-navy">Ledger Copilot</span>
        <Chip className="ml-auto">AI assistant</Chip>
      </div>
      <div className="flex-1 space-y-2.5 p-3">
        {phase >= 2 ? (
          <>
            <ChatBubble from="user" className={rise}>
              {prompt.text}
            </ChatBubble>
            <ChatBubble
              from="copilot"
              className={rise}
              avatar={
                <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-strong text-white">
                  <Sparkles className="size-2.5" aria-hidden="true" />
                </span>
              }
            >
              <CopilotAnswer text={answer.text} flagged={phase >= 3} />
            </ChatBubble>
          </>
        ) : (
          <p className="py-6 text-center text-[11px] text-subtle">Ask Copilot about this sheet</p>
        )}
        {phase >= 3 ? (
          <p className={cn("flex items-center gap-1.5 pl-7 text-[10.5px] font-semibold text-danger", rise)}>
            <Flag className="size-3" aria-hidden="true" />
            Ledger says {formatCr(copilotError.ledger)} Cr. {persona.firstName} flagged it.
          </p>
        ) : null}
      </div>
      <div
        data-cursor="prompt"
        className={cn(
          "mx-3 mb-3 flex items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-[11px] transition-colors duration-300",
          typing ? "border-accent text-navy" : "border-line text-subtle",
        )}
      >
        {typing ? <span className="truncate">{prompt.text}</span> : "Ask Copilot…"}
        <Send className={cn("ml-auto size-3.5 shrink-0", typing && "text-accent")} aria-hidden="true" />
      </div>
    </div>
  );
}

function ActionLog({ phase }: { phase: FinancePhase }) {
  const entries = financeSandbox.actionLog.slice(0, Math.min(phase, financeSandbox.actionLog.length));
  return (
    <div className="rounded-[10px] border border-line bg-white p-3">
      <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Action log</p>
      <ol className="mt-2 space-y-2">
        {entries.map((entry, i) => (
          <li key={entry.time} className={cn("flex gap-2.5 text-[11px] leading-snug", rise)}>
            <span className="font-mono text-[10.5px] text-subtle tabular-nums">{entry.time}</span>
            <span className={cn("text-navy", i === financeSandbox.actionLog.length - 1 && "font-semibold text-danger")}>
              {entry.text}
            </span>
          </li>
        ))}
        {entries.length === 0 ? (
          <li className="text-[11px] text-subtle">Recording starts with your first action</li>
        ) : null}
      </ol>
    </div>
  );
}

export function FinanceSandbox({
  phase = FINAL_PHASE,
  typing = false,
  live = false,
}: {
  phase?: FinancePhase;
  typing?: boolean;
  live?: boolean;
}) {
  return (
    <AppWindow
      title={
        <>
          {financeSandbox.app} · {financeSandbox.file}
        </>
      }
      className="lg:h-full"
      bodyClassName="flex flex-col lg:flex-row"
    >
      <div data-live={live} className="group/sandbox flex min-w-0 flex-1 flex-col bg-[#fafbfd]">
        <ToolMenuBar
          items={["File", "Edit", "View", "Data", "Copilot"]}
          right={
            <span className="inline-flex items-center gap-1.5">
              <Avatar person={persona} size="xs" className="ring-0" />
              <span className="hidden sm:inline">{persona.name}</span>
            </span>
          }
        />
        <div className="flex flex-1 flex-col gap-3 p-3 sm:p-4">
          <div className="hidden md:block">
            <Spreadsheet phase={phase} />
          </div>
          <div className="md:hidden">
            <RegionCards />
          </div>
          <div className="grid flex-1 gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <CopilotPanel phase={phase} typing={typing} />
            <ActionLog phase={phase} />
          </div>
        </div>
      </div>
      <VivokiTaskPanel
        person={persona}
        task={financeSandbox.task}
        timeLeft={financeSandbox.timeLeft}
        tasks={tasksFor(phase)}
        className="border-t border-line pb-4 lg:w-[280px] lg:shrink-0 lg:border-t-0 lg:border-l"
      />
    </AppWindow>
  );
}
