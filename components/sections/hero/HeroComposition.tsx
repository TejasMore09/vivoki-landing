"use client";

import { AnimatePresence, motion, useMotionValue, useSpring, useTransform, type MotionValue } from "motion/react";
import { BadgeCheck, Briefcase, ClipboardCheck, Flag, GraduationCap, Sparkles } from "lucide-react";
import { useRef, type PointerEvent, type ReactNode } from "react";
import { AppSidebar } from "@/components/mockups/AppSidebar";
import { AppWindow } from "@/components/mockups/AppWindow";
import { FloatingCard } from "@/components/mockups/FloatingCard";
import { MeterBar } from "@/components/mockups/MeterBar";
import { ScoreRing } from "@/components/mockups/ScoreRing";
import { Avatar } from "@/components/ui/Avatar";
import { Chip } from "@/components/ui/Chip";
import { useFitScale } from "@/hooks/useFitScale";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { currentModule } from "@/lib/data/learning";
import { bandFor, company, persona, readiness, readinessDelta, stages } from "@/lib/data/persona";
import { copilotError } from "@/lib/data/practice";
import type { Stage } from "@/lib/types";
import { cn } from "@/lib/cn";
import { AssessScreen } from "./screens/AssessScreen";
import { EvaluateScreen } from "./screens/EvaluateScreen";
import { LearnScreen } from "./screens/LearnScreen";
import { PracticeScreen } from "./screens/PracticeScreen";

/** The composition is designed at a fixed size and scaled to fit its column. */
const DESIGN_W = 720;
const DESIGN_H = 640;
/** Window frame in design px; satellite cards keep a clear 20px+ gap above and below it. */
const WIN = { top: 120, left: 56, width: 608, height: 400 } as const;
/** Resting 3D angle of the scene; the pointer adds up to ±TILT, scrolling flattens it to 0. */
const BASE_X = 6;
const BASE_Y = -10;
const TILT = 4;

const stageIcons: Record<Stage, ReactNode> = {
  assess: <ClipboardCheck />,
  practice: <Briefcase />,
  learn: <GraduationCap />,
  evaluate: <BadgeCheck />,
};

const stageStatus: Record<Stage, { label: string; tone: "accent" | "warn" | "success" }> = {
  assess: { label: "Week 0 · In progress", tone: "warn" },
  practice: { label: "Live sandbox", tone: "accent" },
  learn: { label: "Personalized path", tone: "accent" },
  evaluate: { label: "Week 4 · Verified", tone: "success" },
};

const sidebarItems = stages.map((s) => ({ id: s.id, label: s.label, icon: stageIcons[s.id] }));

function Screen({ stage, compact }: { stage: Stage; compact?: boolean }) {
  switch (stage) {
    case "assess":
      return <AssessScreen compact={compact} />;
    case "practice":
      return <PracticeScreen compact={compact} />;
    case "learn":
      return <LearnScreen compact={compact} />;
    case "evaluate":
      return <EvaluateScreen compact={compact} />;
  }
}

/** Top bar inside the window: whose workspace this is and which module is open. */
function WorkspaceBar({ stage, showStatus = true }: { stage: Stage; showStatus?: boolean }) {
  const status = stageStatus[stage];
  const label = stages.find((s) => s.id === stage)?.label;
  return (
    <div className="flex h-10 shrink-0 items-center justify-between gap-2 border-b border-line bg-white px-3.5">
      <div className="flex min-w-0 items-center gap-2 text-[11px]">
        <Avatar person={persona} size="xs" className="text-[10px] ring-0" />
        <span className="truncate font-semibold text-navy">{persona.name}</span>
        <span className="hidden text-subtle sm:inline">{persona.role}</span>
        <span className="text-subtle">/</span>
        <span className="font-semibold text-accent-strong">{label}</span>
      </div>
      {showStatus ? <Chip tone={status.tone}>{status.label}</Chip> : null}
    </div>
  );
}

function ScreenStage({ stage, compact }: { stage: Stage; compact?: boolean }) {
  return (
    <div className="relative min-h-0 flex-1">
      <AnimatePresence initial={false}>
        <motion.div
          key={stage}
          className="absolute inset-0 p-3.5"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.4 }}
        >
          <Screen stage={stage} compact={compact} />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/* ---------- Satellite cards: one per stage, always visible ---------- */

function StepBadge({ index, active }: { index: number; active: boolean }) {
  return (
    <span
      className={cn(
        // z-20: the card's backdrop blur creates its own layer, which would otherwise paint over the badge.
        "absolute -top-3 left-3 z-20 flex size-6 items-center justify-center rounded-full font-display text-[10px] font-bold tabular-nums ring-4 ring-hero transition-colors duration-300",
        active ? "bg-accent-strong text-white" : "bg-white text-subtle shadow-xs",
      )}
    >
      {stages[index].number}
    </span>
  );
}

function AssessCard() {
  return (
    <FloatingCard className="w-[214px]">
      <div className="flex items-center gap-3">
        <ScoreRing value={readiness.week0} size={54} stroke={5} />
        <div className="min-w-0">
          <p className="text-[10px] font-bold tracking-[0.1em] whitespace-nowrap text-subtle uppercase">
            Readiness index
          </p>
          <p className="mt-0.5 font-display text-[14px] font-bold text-navy">{bandFor(readiness.week0)}</p>
          <Chip tone="warn" className="mt-1">
            Week 0 baseline
          </Chip>
        </div>
      </div>
    </FloatingCard>
  );
}

function PracticeCard() {
  return (
    <FloatingCard className="w-[216px]">
      <div className="flex items-start gap-2.5">
        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-danger-soft text-danger">
          <Flag className="size-3.5" />
        </span>
        <div>
          <p className="text-[12.5px] font-bold text-navy">Caught 1 AI error</p>
          <p className="mt-0.5 text-[10px] leading-snug text-body">
            {copilotError.region}: Copilot −{Math.abs(copilotError.copilotSaid)} · Ledger −
            {Math.abs(copilotError.ledger)} Cr
          </p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between">
        <Chip tone="accent">Q3 variance sandbox</Chip>
        <span className="text-[10px] font-medium text-subtle">Task 3 of 4</span>
      </div>
    </FloatingCard>
  );
}

function LearnCard() {
  return (
    <FloatingCard className="w-[228px]">
      <div className="flex items-center gap-2">
        <span className="flex size-6 items-center justify-center rounded-full bg-accent-strong text-white">
          <Sparkles className="size-3" />
        </span>
        <p className="text-[11px] font-bold text-navy">AI Tutor</p>
        <span className="ml-auto text-[10px] text-subtle">just now</span>
      </div>
      <p className="mt-2 text-[11px] leading-snug text-navy">
        Let&apos;s practice writing an AI-use caveat for your Q3 summary <span className="text-accent-strong">→</span>
      </p>
      <div className="mt-2.5 flex items-center gap-2">
        <span className="text-[10px] font-medium whitespace-nowrap text-body">
          Module {currentModule.week} · {currentModule.progress}%
        </span>
        <MeterBar value={currentModule.progress} height={4} />
      </div>
    </FloatingCard>
  );
}

function EvaluateCard() {
  return (
    <FloatingCard tone="dark" glow="lg" className="w-[216px]">
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold tracking-[0.14em] text-[#7cc0f7] uppercase">Readiness report</p>
        <span className="inline-flex items-center gap-1 rounded-chip bg-success/20 px-1.5 py-0.5 text-[10px] font-semibold text-[#5ee0b0]">
          <BadgeCheck className="size-2.5" /> Verified
        </span>
      </div>
      <div className="mt-2.5 flex items-center gap-3">
        <ScoreRing value={readiness.week4} baseline={readiness.week0} size={54} stroke={5} tone="dark" />
        <div>
          <p className="font-display text-[14px] font-bold">{bandFor(readiness.week4)}</p>
          <p className="text-[10px] text-white/60">
            <span className="font-semibold text-[#5ee0b0]">+{readinessDelta}</span> · {readiness.cohortRank}
          </p>
        </div>
      </div>
    </FloatingCard>
  );
}

/**
 * Positions in design px. Cards sit in the bands above and below the window, never
 * over it, so no live content is hidden. `drift` is the scroll parallax; `z` is the
 * card's depth in front of the window. Cards are inset from the edges so the 3D
 * perspective never pushes them outside the frame. Clockwise loop:
 * Assess → Practice → Learn → Evaluate. The Evaluate card is the payoff, so it is never dimmed.
 */
const satellites: { stage: Stage; className: string; card: ReactNode; drift: number; z: number; keep?: boolean }[] = [
  { stage: "assess", className: "left-[22px] top-[14px]", card: <AssessCard />, drift: -50, z: 40 },
  { stage: "practice", className: "right-[18px] top-[8px]", card: <PracticeCard />, drift: -80, z: 30 },
  { stage: "learn", className: "right-[14px] bottom-[10px]", card: <LearnCard />, drift: -30, z: 50 },
  { stage: "evaluate", className: "left-[16px] bottom-[6px]", card: <EvaluateCard />, drift: -65, z: 70, keep: true },
];

/** Dashed loop joining the four cards; the segment leading into the active stage lights up. */
function JourneyLoop({ activeIndex }: { activeIndex: number }) {
  const x1 = 30;
  const y1 = 34;
  const x2 = DESIGN_W - 30;
  const y2 = DESIGN_H - 34;
  // Segment i leads into stage i: left side closes the loop back into Assess.
  const segments = [
    `M ${x1} ${y2} L ${x1} ${y1}`,
    `M ${x1} ${y1} L ${x2} ${y1}`,
    `M ${x2} ${y1} L ${x2} ${y2}`,
    `M ${x2} ${y2} L ${x1} ${y2}`,
  ];
  return (
    <svg className="absolute inset-0" width={DESIGN_W} height={DESIGN_H} aria-hidden="true">
      <rect
        x={x1}
        y={y1}
        width={x2 - x1}
        height={y2 - y1}
        rx={28}
        fill="none"
        className="stroke-line-strong"
        strokeWidth={1.5}
        strokeDasharray="4 6"
      />
      {segments.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          className="stroke-accent"
          strokeWidth={2}
          strokeLinecap="round"
          initial={false}
          animate={{ opacity: i === activeIndex ? 0.9 : 0 }}
          transition={{ duration: 0.5 }}
        />
      ))}
    </svg>
  );
}

interface HeroCompositionProps {
  activeIndex: number;
  scrollProgress: MotionValue<number>;
  reduced: boolean;
}

/** Desktop and tablet: the scaled composition with window, loop and four satellites. */
export function HeroComposition({ activeIndex, scrollProgress, reduced }: HeroCompositionProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const scale = useFitScale(frameRef, DESIGN_W);
  const active = stages[activeIndex].id;
  const depth = reduced ? 0 : 1;
  const windowScale = useTransform(scrollProgress, [0, 1], [1, 1 - 0.04 * depth]);
  const windowY = useTransform(scrollProgress, [0, 1], [0, -20 * depth]);

  // Pointer tilt: desktop with a fine pointer only, smoothed by a spring.
  const canTilt = useMediaQuery("(min-width: 1024px) and (hover: hover) and (pointer: fine)") && !reduced;
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const tiltX = useSpring(pointerX, { stiffness: 120, damping: 18, mass: 0.6 });
  const tiltY = useSpring(pointerY, { stiffness: 120, damping: 18, mass: 0.6 });
  // Scrolling away flattens the scene to 0deg over the first half of the hero. At scroll 0 this
  // is 1 for everyone, so the server and client first renders match.
  const flat = useTransform(scrollProgress, (p) => (reduced ? 1 : 1 - Math.min(p / 0.5, 1)));
  const rotateX = useTransform([tiltY, flat], ([t, f]: number[]) => (BASE_X - t * TILT) * f);
  const rotateY = useTransform([tiltX, flat], ([t, f]: number[]) => (BASE_Y + t * TILT) * f);

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!canTilt) return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
    pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
  };
  const onPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={frameRef}
      aria-hidden="true"
      className="relative w-full select-none"
      style={{ aspectRatio: `${DESIGN_W} / ${DESIGN_H}` }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
    >
      <div
        className="absolute top-0 left-0 origin-top-left"
        style={{
          width: DESIGN_W,
          height: DESIGN_H,
          transform: `scale(${scale ?? 1})`,
          visibility: scale === null ? "hidden" : undefined,
          perspective: 1600,
        }}
      >
        <motion.div className="absolute inset-0 transform-3d" style={{ rotateX, rotateY }}>
          {/* Soft brand-blue glow sitting behind the window. */}
          <div
            className="pointer-events-none absolute -inset-x-10 top-[40px] bottom-[20px] rounded-full bg-[radial-gradient(closest-side,rgb(22_143_240/0.26),rgb(2_183_235/0.08)_55%,transparent)]"
            style={{ transform: "translateZ(-80px)" }}
          />
          <JourneyLoop activeIndex={activeIndex} />

          <motion.div
            className="absolute"
            style={{
              top: WIN.top,
              left: WIN.left,
              width: WIN.width,
              height: WIN.height,
              scale: windowScale,
              y: windowY,
            }}
          >
            <motion.div
              className="h-full"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <AppWindow
                title={<>Vivoki · {company.name} workspace</>}
                sidebar={<AppSidebar items={sidebarItems} activeId={active} />}
                className="h-full"
                bodyClassName="flex flex-col bg-[#fafbfd]"
              >
                <WorkspaceBar stage={active} showStatus={false} />
                <ScreenStage stage={active} />
              </AppWindow>
            </motion.div>
          </motion.div>

          {satellites.map((s, i) => (
            <Satellite
              key={s.stage}
              index={i}
              active={i === activeIndex}
              className={s.className}
              scrollProgress={scrollProgress}
              drift={s.drift * depth}
              z={s.z}
              keep={s.keep}
            >
              {s.card}
            </Satellite>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

interface SatelliteProps {
  index: number;
  active: boolean;
  className: string;
  drift: number;
  z: number;
  /** Never dimmed (the Evaluate payoff card). */
  keep?: boolean;
  scrollProgress: MotionValue<number>;
  children: ReactNode;
}

function Satellite({ index, active, className, drift, z, keep = false, scrollProgress, children }: SatelliteProps) {
  const y = useTransform(scrollProgress, [0, 1], [0, drift]);
  return (
    <motion.div className={cn("absolute z-10", className)} style={{ y, z }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.7 + index * 0.12 }}
      >
        {/* Inactive cards dim only slightly; the active one lifts. */}
        <motion.div
          className="relative"
          initial={false}
          animate={{ scale: active ? 1.04 : 1, opacity: active || keep ? 1 : 0.9 }}
          transition={{ duration: 0.45 }}
        >
          <StepBadge index={index} active={active} />
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Mobile: the window without its sidebar plus a week-0 → week-4 pair underneath. */
export function HeroCompositionMobile({ activeIndex }: { activeIndex: number }) {
  const active = stages[activeIndex].id;
  return (
    <div aria-hidden="true" className="select-none">
      <AppWindow
        title={<>Vivoki · {company.name}</>}
        className="h-[456px] min-[360px]:h-[430px]"
        bodyClassName="flex flex-col bg-[#fafbfd]"
      >
        <WorkspaceBar stage={active} />
        <ScreenStage stage={active} compact />
      </AppWindow>
      <div className="mt-3 grid grid-cols-2 gap-3 text-left">
        <FloatingCard className="flex items-center gap-2.5 p-2.5">
          <ScoreRing value={readiness.week0} size={44} stroke={4} />
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-subtle uppercase">Week 0</p>
            <p className="font-display text-[12px] font-bold text-navy">{bandFor(readiness.week0)}</p>
          </div>
        </FloatingCard>
        <FloatingCard tone="dark" glow className="flex items-center gap-2.5 p-2.5">
          <ScoreRing value={readiness.week4} baseline={readiness.week0} size={44} stroke={4} tone="dark" />
          <div>
            <p className="text-[10px] font-bold tracking-[0.12em] text-[#7cc0f7] uppercase">Week 4</p>
            <p className="font-display text-[12px] font-bold">{bandFor(readiness.week4)}</p>
          </div>
        </FloatingCard>
      </div>
    </div>
  );
}
