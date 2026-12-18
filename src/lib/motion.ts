"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * The only way components should animate.
 *
 * Everything is visible in plain HTML/CSS; elements are hidden only by the
 * tweens created in `setup`. If setup throws, or GSAP's ticker never runs,
 * every inline style is reverted, so the content always ends up visible.
 * Register animations under MOTION: with reduced motion nothing runs at all.
 */
export function useMotion(
  root: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, root: HTMLElement) => void,
) {
  useGSAP(
    () => {
      if (!root.current) return;
      const mm = gsap.matchMedia(root);

      try {
        setup(mm, root.current);
      } catch (error) {
        console.error("Animation setup failed, showing static content.", error);
        mm.revert();
        return;
      }

      const startFrame = gsap.ticker.frame;
      const watchdog = window.setTimeout(() => {
        if (gsap.ticker.frame - startFrame < 2) mm.revert();
      }, 2000);
      return () => window.clearTimeout(watchdog);
    },
    { scope: root },
  );
}
