"use client";

import { useMotionValueEvent, useScroll } from "motion/react";

import { useState } from "react";

export function useScrollDirection(threshold = 10) {
  const { scrollY } = useScroll();
  const [direction, setDirection] = useState<"up" | "down">("up");
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    const diff = y - prev;

    if (Math.abs(diff) > threshold) {
      setDirection(diff > 0 ? "down" : "up");
    }
    setScrolled(y > 50);
  });

  return { direction, scrolled };
}