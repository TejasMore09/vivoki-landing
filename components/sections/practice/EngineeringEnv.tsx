import { FileCode, Folder, MessageSquare, Sparkles, TerminalSquare } from "lucide-react";
import { Fragment } from "react";
import { AppWindow } from "@/components/mockups/AppWindow";
import { cast } from "@/lib/data/persona";
import { engineeringEnv } from "@/lib/data/practice";
import { cn } from "@/lib/cn";
import { ToolMenuBar, VivokiTaskPanel } from "./SandboxParts";

const fileName = engineeringEnv.file.split("/").pop();

function FileTree() {
  return (
    <div className="hidden w-[168px] shrink-0 border-r border-app-line bg-app py-3 md:block">
      <p className="px-3 text-[9.5px] font-bold tracking-[0.16em] text-white/35 uppercase">Explorer</p>
      <ul className="mt-2 space-y-0.5 font-mono text-[11px]">
        {engineeringEnv.tree.map((entry) => {
          const isFolder = entry.endsWith("/");
          const name = entry.trim();
          const active = name === fileName;
          return (
            <li
              key={entry}
              className={cn(
                "flex items-center gap-1.5 py-0.5 pr-2",
                entry.startsWith(" ") ? "pl-6" : "pl-3",
                active ? "bg-accent/15 text-white" : "text-white/55",
              )}
            >
              {isFolder ? (
                <Folder className="size-3 shrink-0 text-[#7cc0f7]" aria-hidden="true" />
              ) : (
                <FileCode className="size-3 shrink-0" aria-hidden="true" />
              )}
              <span className="truncate">{name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

function Editor() {
  return (
    <div className="flex min-w-0 flex-1 flex-col">
      <div className="flex h-8 items-center gap-3 border-b border-app-line bg-app px-3 text-[11px]">
        <span className="inline-flex items-center gap-1.5 border-b-2 border-accent py-1.5 font-mono text-white">
          <FileCode className="size-3" aria-hidden="true" /> {fileName}
        </span>
        <span className="ml-auto inline-flex items-center gap-1 text-[#7cc0f7]">
          <Sparkles className="size-3" aria-hidden="true" /> Copilot suggestion · lines 12–16
        </span>
      </div>
      <div className="flex-1 overflow-hidden bg-[#0d152e] py-2.5 font-mono text-[11.5px] leading-[1.75]">
        {engineeringEnv.code.map((line) => {
          const comment = engineeringEnv.reviewComments.find((c) => c.line === line.n);
          return (
            <Fragment key={line.n}>
              <div className={cn("flex items-center pr-3", line.flag && "bg-danger/12")}>
                <span
                  className={cn(
                    "w-10 shrink-0 border-l-2 pr-3 text-right text-white/30 tabular-nums",
                    line.flag ? "border-danger text-[#ff8a8a]" : "border-transparent",
                  )}
                >
                  {line.n}
                </span>
                <code className="min-w-0 flex-1 truncate whitespace-pre text-[#d7e3ff]">{line.text}</code>
                {line.flag ? (
                  <span className="ml-2 hidden shrink-0 rounded-chip bg-danger/20 px-1.5 text-[10px] font-semibold text-[#ff9b9b] sm:inline">
                    {line.flag}
                  </span>
                ) : null}
              </div>
              {comment ? (
                <div className="my-1 mr-3 ml-10 flex items-start gap-2 rounded-[8px] border border-white/10 bg-white/6 px-2.5 py-1.5 font-sans text-[11px] leading-snug text-white/85">
                  <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-success text-[7.5px] font-bold text-white">
                    {cast.engineer.initials}
                  </span>
                  <span>{comment.text}</span>
                  <MessageSquare className="mt-0.5 ml-auto size-3 shrink-0 text-white/40" aria-hidden="true" />
                </div>
              ) : null}
            </Fragment>
          );
        })}
      </div>
      <div className="border-t border-app-line bg-app px-3 py-2.5 font-mono text-[11px] leading-relaxed">
        <p className="mb-1 inline-flex items-center gap-1.5 font-sans text-[9.5px] font-bold tracking-[0.16em] text-white/35 uppercase">
          <TerminalSquare className="size-3" aria-hidden="true" /> Terminal
        </p>
        {engineeringEnv.terminal.map((line, i) => (
          <p
            key={line}
            className={cn(
              i === 0 ? "text-white/80" : "text-white/50",
              i === engineeringEnv.terminal.length - 1 && "font-semibold text-[#ff8a8a]",
            )}
          >
            {line}
          </p>
        ))}
      </div>
    </div>
  );
}

export function EngineeringEnv() {
  return (
    <AppWindow
      tone="dark"
      title={
        <>
          {engineeringEnv.app} · {engineeringEnv.file}
        </>
      }
      className="lg:h-full"
      bodyClassName="flex flex-col lg:flex-row"
    >
      <div className="flex min-w-0 flex-1 flex-col">
        <ToolMenuBar tone="dark" items={["File", "Edit", "Selection", "Run", "Terminal"]} right="main · PR #482" />
        <div className="flex min-h-0 flex-1">
          <FileTree />
          <Editor />
        </div>
      </div>
      <VivokiTaskPanel
        person={cast.engineer}
        task={engineeringEnv.task}
        timeLeft={engineeringEnv.timeLeft}
        tasks={engineeringEnv.tasks}
        className="pb-4 lg:w-[280px] lg:shrink-0"
      />
    </AppWindow>
  );
}
