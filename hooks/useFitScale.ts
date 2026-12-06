"use client";

import { useLayoutEffect, useState, type RefObject } from "react";

/**
 * Scale factor that fits a fixed-size design (designWidth px) into the width
 * of `ref`. Null until measured, so callers can keep the content hidden for
 * that first frame. Applied with `transform`, which never causes layout shift.
 */
export function useFitScale(ref: RefObject<HTMLElement | null>, designWidth: number) {
  const [scale, setScale] = useState<number | null>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;
    const update = () => setScale(element.clientWidth / designWidth);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, designWidth]);

  return scale;
}
