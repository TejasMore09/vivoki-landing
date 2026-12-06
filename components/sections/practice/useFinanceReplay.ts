"use client";

import { useInView } from "motion/react";
import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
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
 * Plays the finance task once when it first scrolls into view (desktop, motion
 * allowed). Hovering pauses it. Before arming, and wherever it can't run, the
 * sandbox shows its final state, so nothing is ever hidden from anyone.
 */
export function useFinanceReplay(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  const [t, setT] = useState<number | null>(null);
  const [hovered, setHovered] = useState(false);
  const armed = useRef(false);
  const near = useInView(ref, { margin: "300px 0px 300px 0px" });
  const seen = useInView(ref, { amount: 0.45 });

  // Rewind to the start just before the sandbox scrolls into view.
  useEffect(() => {
    if (!enabled || !near || armed.current) return;
    const id = window.setTimeout(() => {
      armed.current = true;
      setT(0);
    }, 0);
    return () => window.clearTimeout(id);
  }, [enabled, near]);

  const running = enabled && t !== null && t < END && seen && !hovered;
  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setT((v) => (v === null ? v : Math.min(v + 1, END))), TICK_MS);
    return () => window.clearInterval(id);
  }, [running]);

  const replay = useCallback(() => {
    armed.current = true;
    setT(0);
  }, []);

  const active = enabled && t !== null;
  return {
    phase: active ? phaseAt(t) : FINAL_PHASE,
    typing: active && t >= 22 && t < 30,
    target: active && t < END ? targetAt(t) : null,
    clicking: active && CLICKS.includes(t),
    cursorVisible: active && t < 52,
    done: active && t >= END,
    replay,
    hoverProps: {
      onMouseEnter: () => setHovered(true),
      onMouseLeave: () => setHovered(false),
    },
  };
}
