"use client";

import { useEffect, useState } from "react";

/**
 * Steps through `count` items every `interval` ms while `running` is true.
 * Selecting an item manually restarts the timer from that item.
 */
export function useAutoCycle(count: number, interval: number, running: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => setIndex((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [index, running, count, interval]);

  return [index, setIndex] as const;
}

/** False while the browser tab is hidden, so auto-play does not run in the background. */
export function usePageVisible() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const update = () => setVisible(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return visible;
}
