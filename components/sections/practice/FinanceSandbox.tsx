import { EyeOff, Flag, Send, Sparkles } from "lucide-react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { ChatBubble } from "@/components/mockups/ChatBubble";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { persona } from "@/lib/data/persona";
import { copilotError, financeSandbox, formatCr, varianceRows, varianceTotals } from "@/lib/data/practice";
import { cn } from "@/lib/cn";
import { ToolMenuBar, VivokiTaskPanel } from "./SandboxParts";

const columns = ["A", "B", "C", "D", "E", "F", "G"];
const headers = ["Region", "Client", "Accounts", "Plan ₹Cr", "Actual ₹Cr", "Variance", "Note"];

/** "₹1.8 Cr" inside the copilot's answer gets the wavy error underline. */
function CopilotAnswer({ text }: { text: string }) {
  const wrong = `₹${Math.abs(copilotError.copilotSaid)} Cr`;
  const [before, after] = text.split(wrong);
  return (
    <>
      {before}
      <span className="rounded-[3px] bg-danger-soft px-0.5 font-semibold text-danger underline decoration-danger decoration-wavy underline-offset-2">
        {wrong}
      </span>
      {after}
    </>
  );
}

function Spreadsheet() {
  return (
    <div className="overflow-hidden rounded-[10px] border border-line bg-white">
      {/* Formula bar: the selected cell is the one Ananya flagged. */}
      <div className="flex items-center gap-2 border-b border-line px-2.5 py-1.5 text-[11px]">
        <span className="rounded-[5px] border border-line px-1.5 py-0.5 font-semibold text-navy">F4</span>
        <span className="font-serif text-subtle italic">fx</span>
        <span className="font-mono text-[11px] text-navy">=E4-D4</span>
        <span className="ml-auto inline-flex items-center gap-1 font-semibold text-danger">
          <Flag className="size-3" aria-hidden="true" /> Flagged by {persona.firstName}
        </span>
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
                className={cn(
                  "border-r border-line py-1 font-medium last:border-r-0",
                  c === "F" && "bg-danger-soft text-danger",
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
                {h === "Client" ? (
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
            const flagged = row.region === copilotError.region;
            return (
              <tr key={row.region} className="border-t border-line">
                <td className="border-r border-line bg-soft text-center text-[10px] text-subtle">{i + 2}</td>
                <td className="border-r border-line px-2 py-1.5 font-medium text-navy">{row.region}</td>
                <td className="border-r border-line px-2 py-1.5">
                  <span className="block h-2.5 w-full max-w-16 rounded-[3px] bg-line-strong/70" />
                </td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.accounts}</td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.plan.toFixed(1)}</td>
                <td className="border-r border-line px-2 py-1.5 text-right text-body">{row.actual.toFixed(1)}</td>
                <td
                  className={cn(
                    "border-r border-line px-2 py-1.5 text-right font-semibold",
                    variance < 0 ? "text-danger" : "text-success",
                    flagged && "bg-danger-soft ring-2 ring-danger ring-inset",
                  )}
                >
                  {formatCr(variance)}
                </td>
                <td className="truncate px-2 py-1.5">
                  {flagged ? (
                    <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-danger">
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

/** Small screens: the same rows as a card list. */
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
            <p className="mt-0.5 text-[11px] text-subtle">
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

function CopilotPanel() {
  const [prompt, answer] = financeSandbox.copilotThread;
  return (
    <div className="flex flex-col rounded-[10px] border border-accent/25 bg-white">
      <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
        <Sparkles className="size-3.5 text-accent" aria-hidden="true" />
        <span className="text-[11px] font-bold text-navy">Ledger Copilot</span>
        <Chip className="ml-auto">AI assistant</Chip>
      </div>
      <div className="space-y-2.5 p-3">
        <ChatBubble from="user">{prompt.text}</ChatBubble>
        <ChatBubble
          from="copilot"
          avatar={
            <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-accent text-white">
              <Sparkles className="size-2.5" aria-hidden="true" />
            </span>
          }
        >
          <CopilotAnswer text={answer.text} />
        </ChatBubble>
        <p className="flex items-center gap-1.5 pl-7 text-[10.5px] font-semibold text-danger">
          <Flag className="size-3" aria-hidden="true" />
          Ledger says {formatCr(copilotError.ledger)} Cr. {persona.firstName} flagged it.
        </p>
      </div>
      <div className="mx-3 mb-3 flex items-center gap-2 rounded-[8px] border border-line px-2.5 py-1.5 text-[11px] text-subtle">
        Ask Copilot…
        <Send className="ml-auto size-3.5" aria-hidden="true" />
      </div>
    </div>
  );
}

function ActionLog() {
  return (
    <div className="rounded-[10px] border border-line bg-white p-3">
      <p className="text-[10px] font-bold tracking-[0.16em] text-subtle uppercase">Action log</p>
      <ol className="mt-2 space-y-2">
        {financeSandbox.actionLog.map((entry, i) => (
          <li key={entry.time} className="flex gap-2.5 text-[11px] leading-snug">
            <span className="font-mono text-[10.5px] text-subtle tabular-nums">{entry.time}</span>
            <span className={cn("text-navy", i === financeSandbox.actionLog.length - 1 && "font-semibold text-danger")}>
              {entry.text}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function FinanceSandbox() {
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
      <div className="flex min-w-0 flex-1 flex-col bg-[#fafbfd]">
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
            <Spreadsheet />
          </div>
          <div className="md:hidden">
            <RegionCards />
          </div>
          <div className="grid flex-1 gap-3 md:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
            <CopilotPanel />
            <ActionLog />
          </div>
        </div>
      </div>
      <VivokiTaskPanel
        person={persona}
        task={financeSandbox.task}
        timeLeft={financeSandbox.timeLeft}
        tasks={financeSandbox.tasks}
        className="border-t border-line pb-4 lg:w-[280px] lg:shrink-0 lg:border-t-0 lg:border-l"
      />
    </AppWindow>
  );
}
