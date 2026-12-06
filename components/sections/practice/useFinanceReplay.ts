"use client";

import { useInView } from "motion/react";
import { useCallback, useEffect, useState, type RefObject } from "react";
import { FINAL_PHASE, type FinancePhase } from "./FinanceSandbox";

/** Script in 100 ms ticks: move, click, then the sandbox reacts. */
const TICK_MS = 100;
const END = 54;
const CLICKS = [9, 10, 21, 22, 40, 41];

function phaseAt(t: number): FinancePhase {
  if (t < 10) return 0; // heading for column B
  if (t < 30) return 1; // column redacted; typing the prompt
  if (t < 41) return 2; // Copilot has answered
  if (t < 48) return 3; // West flagged
  return 4; // the CFO's message arrives
}

function targetAt(t: number) {
  if (t < 13) return "redact";
  if (t < 32) return "prompt";
  return "flag";
}

/**
 * The sandbox always rests on its final, flagged state. The ghost-cursor
 * replay runs only when someone presses "Replay task" (desktop, motion
 * allowed), so scrolling past never leaves the mockup half-built. It pauses
 * if the sandbox leaves the viewport and snaps back to the end state when done.
 */
export function useFinanceReplay(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [t, setT] = useState<number | null>(null);
  const visible = useInView(ref, { amount: 0.2 });

  const running = enabled && t !== null && t < END && visible;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setT((v) => (v === null ? v : Math.min(v + 1, END))), TICK_MS);
    return () => window.clearInterval(id);
  }, [running]);

  // Finished: go back to the static end state (also hides the cursor).
  useEffect(() => {
    if (t !== END) return;
    const id = window.setTimeout(() => setT(null), 0);
    return () => window.clearTimeout(id);
  }, [t]);

  const replay = useCallback(() => setT(0), []);

  const active = enabled && t !== null;
  return {
    phase: active ? phaseAt(t) : FINAL_PHASE,
    typing: active && t >= 22 && t < 30,
    target: active && t < END ? targetAt(t) : null,
    clicking: active && CLICKS.includes(t),
    cursorVisible: active && t < 52,
    playing: active,
    replay,
  };
}
