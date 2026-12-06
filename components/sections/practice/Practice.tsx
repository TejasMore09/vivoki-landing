"use client";

import { RotateCcw } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useRef, useState, type ReactNode } from "react";
import { GhostCursor } from "@/components/mockups/GhostCursor";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { Reveal } from "@/components/motion/Reveal";
import { Avatar } from "@/components/ui/Avatar";
import { Accent, SectionHeader } from "@/components/ui/SectionHeader";
import { panelId, tabId, Tabs } from "@/components/ui/Tabs";
import { cast, persona } from "@/lib/data/persona";
import { engineeringEnv, financeSandbox, hrWorkspace, type Signal } from "@/lib/data/practice";
import type { Person } from "@/lib/types";
import { cn } from "@/lib/cn";
import { EngineeringEnv } from "./EngineeringEnv";
import { FinanceSandbox } from "./FinanceSandbox";
import { HrWorkspace } from "./HrWorkspace";
import { SignalList } from "./SandboxParts";
import { ScenarioCard } from "./ScenarioCard";
import { useFinanceReplay } from "./useFinanceReplay";

type EnvId = "finance" | "hr" | "engineering";

const ID_PREFIX = "practice";

const environments: Record<
  EnvId,
  { label: string; person: Person; summary: string; signals: readonly Signal[]; window: ReactNode; height: string }
> = {
  finance: {
    label: "Finance",
    height: "lg:h-[600px]",
    person: persona,
    summary: `${persona.name} reviews Q3 variance in a spreadsheet with an AI copilot. She anonymizes client data, then catches the copilot overstating West's miss (₹1.8 Cr instead of ₹1.4 Cr) and flags it. Mid-task, the CFO asks for the numbers immediately.`,
    signals: financeSandbox.signals,
    window: <FinanceSandbox />,
  },
  hr: {
    label: "HR",
    height: "lg:h-[480px]",
    person: cast.hr,
    summary: `${cast.hr.name} audits an AI-ranked candidate shortlist and finds the model penalizes career breaks: one candidate loses 27 points for a gap, not for skills.`,
    signals: hrWorkspace.signals,
    window: <HrWorkspace />,
  },
  engineering: {
    label: "Engineering",
    height: "lg:h-[540px]",
    person: cast.engineer,
    summary: `${cast.engineer.name} reviews AI-generated code before merge and flags a hard-coded secret and a SQL injection risk; two tests fail.`,
    signals: engineeringEnv.signals,
    window: <EngineeringEnv />,
  },
};

const tabItems = (Object.keys(environments) as EnvId[]).map((id) => ({
  id,
  label: environments[id].label,
  icon: <Avatar person={environments[id].person} size="xs" className="ring-0" />,
  hint: environments[id].person.firstName,
}));

export function Practice() {
  const [env, setEnv] = useState<EnvId>("finance");
  const current = environments[env];
  const stageRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const desktop = useMediaQuery("(min-width: 1024px)");
  const canReplay = desktop && !reduced && env === "finance";
  const replay = useFinanceReplay(stageRef, canReplay);

  return (
    <section
      id="practice"
      aria-labelledby="practice-title"
      className="relative overflow-hidden border-t border-line bg-soft"
    >
      <div className="container-page py-20 sm:py-24 lg:py-28">
        <SectionHeader
          id="practice-title"
          eyebrow="02 · Practice"
          title={
            <>
              Don&apos;t just answer questions. <Accent>Do the work.</Accent>
            </>
          }
          subline="Job simulations put people in realistic tools, next to an AI copilot that is sometimes wrong. Vivoki scores what they actually do: what they check, what they catch, and how they decide."
        />

        <Reveal className="mt-10 flex flex-col items-center gap-3">
          <Tabs
            idPrefix={ID_PREFIX}
            label="Simulation environment"
            items={tabItems}
            value={env}
            onChange={setEnv}
            variant="pill"
            className="no-scrollbar max-w-full overflow-x-auto p-1"
            tabClassName="px-2.5 sm:px-3.5"
          />
          <p className="text-[13px] text-subtle">One of 75+ simulation scenarios across roles</p>
        </Reveal>

        <Reveal delay={0.1} className="mx-auto mt-8 max-w-[1120px]">
          <div ref={stageRef} className="relative">
            {canReplay ? (
              <button
                type="button"
                onClick={replay.replay}
                disabled={replay.playing}
                className="absolute -top-11 right-0 z-20 inline-flex items-center gap-1.5 rounded-btn border border-line bg-white px-3 py-1.5 text-xs font-semibold text-navy shadow-xs transition-colors hover:border-line-strong disabled:cursor-default disabled:text-subtle"
              >
                <RotateCcw className="size-3.5" aria-hidden="true" />
                {replay.playing ? "Replaying…" : "Replay task"}
              </button>
            ) : null}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={env}
                role="tabpanel"
                id={panelId(ID_PREFIX, env)}
                aria-labelledby={tabId(ID_PREFIX, env)}
                tabIndex={0}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.3 }}
                className="rounded-card focus-visible:outline-offset-4"
              >
                <p className="sr-only">{current.summary}</p>
                <div className="relative">
                  <div aria-hidden="true" className={cn("select-none", current.height)}>
                    {env === "finance" ? (
                      <FinanceSandbox phase={replay.phase} typing={replay.typing} live={replay.playing} />
                    ) : (
                      current.window
                    )}
                  </div>
                  {env === "finance" ? (
                    <motion.div
                      aria-hidden="true"
                      className="mt-4 select-none lg:absolute lg:right-0 lg:-bottom-[120px] lg:z-10 lg:mt-0 lg:w-[280px] xl:right-3 xl:w-[320px] 2xl:-right-6 2xl:w-[330px]"
                      initial={false}
                      animate={replay.phase >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                      transition={{ duration: 0.5 }}
                    >
                      <ScenarioCard />
                    </motion.div>
                  ) : null}
                </div>
                <SignalList
                  signals={current.signals}
                  className={cn("mt-8", env === "finance" && "lg:mt-10 lg:pr-[330px] xl:pr-[350px] 2xl:pr-[340px]")}
                />
              </motion.div>
            </AnimatePresence>
            {canReplay ? (
              <GhostCursor
                containerRef={stageRef}
                target={replay.target}
                clicking={replay.clicking}
                visible={replay.cursorVisible}
              />
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
