"use client";

import { animate, motion, useMotionValue } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";

interface GhostCursorProps {
  /** Container the cursor is positioned in; targets are looked up inside it. */
  containerRef: RefObject<HTMLElement | null>;
  /** Value of the `data-cursor` attribute to move to, or null to stay put. */
  target: string | null;
  clicking: boolean;
  visible: boolean;
}

/**
 * Scripted pointer that glides between `[data-cursor]` targets. Position is
 * driven by motion values (transform only), so moving it never re-renders.
 */
export function GhostCursor({ containerRef, target, clicking, visible }: GhostCursorProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const placed = useRef(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !target) return;
    const el = container.querySelector<HTMLElement>(`[data-cursor="${target}"]`);
    if (!el) return;
    const box = container.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    const tx = r.left - box.left + r.width * 0.55;
    const ty = r.top - box.top + r.height * 0.6;
    if (!placed.current) {
      // First target: start a little below-right of it rather than flying in from the corner.
      x.set(tx + 120);
      y.set(ty + 90);
      placed.current = true;
    }
    const opts = { duration: 0.75, ease: [0.45, 0, 0.2, 1] as const };
    const ax = animate(x, tx, opts);
    const ay = animate(y, ty, opts);
    return () => {
      ax.stop();
      ay.stop();
    };
  }, [containerRef, target, x, y]);

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 z-30"
      style={{ x, y }}
      initial={false}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.3 }}
    >
      <motion.span
        className="absolute -top-3 -left-3 size-6 rounded-full bg-accent/30"
        initial={false}
        animate={{ scale: clicking ? 1.6 : 0.4, opacity: clicking ? 1 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <motion.svg
        width="20"
        height="22"
        viewBox="0 0 20 22"
        className="relative drop-shadow-[0_2px_4px_rgba(17,0,69,0.35)]"
        initial={false}
        animate={{ scale: clicking ? 0.85 : 1 }}
        transition={{ duration: 0.15 }}
      >
        <path
          d="M2 1.5v16.2l4.3-4.1 2.8 6.4 3-1.3-2.8-6.3h6.2L2 1.5z"
          fill="#110045"
          stroke="white"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </motion.svg>
    </motion.div>
  );
}
