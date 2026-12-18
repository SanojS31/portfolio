"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, type RefObject } from "react";
import { useHydrated } from "./browser";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export { gsap, ScrollTrigger };

export const MOTION = "(prefers-reduced-motion: no-preference)";
export const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * Calls `onStall` if GSAP's ticker does not run within two seconds. A tab
 * opened in the background gets no frames, so there we wait until it is seen.
 */
function watchTicker(onStall: () => void) {
  let frames = 0;
  let timer = 0;
  const count = () => {
    if (++frames >= 2) gsap.ticker.remove(count);
  };
  const check = () => {
    if (frames >= 2) return;
    if (document.hidden) {
      document.addEventListener("visibilitychange", arm, { once: true });
    } else {
      onStall();
    }
  };
  const arm = () => {
    timer = window.setTimeout(check, 2000);
  };

  gsap.ticker.add(count);
  arm();
  return () => {
    window.clearTimeout(timer);
    document.removeEventListener("visibilitychange", arm);
    gsap.ticker.remove(count);
  };
}

/**
 * For components that fold content away once hydrated, which moves everything
 * below them: re-measures the scroll triggers. It waits two frames because a
 * refresh restores the old scroll offset, which would undo the browser's own
 * correction and make the page jump for anyone already scrolled past.
 */
export function useRefreshAfterFold() {
  const hydrated = useHydrated();

  useEffect(() => {
    if (!hydrated) return;
    let frame = requestAnimationFrame(() => {
      frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => cancelAnimationFrame(frame);
  }, [hydrated]);
}

/**
 * The only way components should animate.
 *
 * Everything is visible in plain HTML/CSS; elements are hidden only by the
 * tweens created in `setup`. If setup throws, or GSAP's ticker never runs,
 * every inline style is reverted, so the content always ends up visible.
 * Register animations under MOTION: with reduced motion nothing runs at all.
 *
 * When a value in `dependencies` changes, everything is reverted and set up
 * again.
 */
export function useMotion(
  root: RefObject<HTMLElement | null>,
  setup: (mm: gsap.MatchMedia, root: HTMLElement) => void,
  dependencies: unknown[] = [],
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

      return watchTicker(() => mm.revert());
    },
    { scope: root, dependencies, revertOnUpdate: true },
  );
}
