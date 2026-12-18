"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import styles from "./hero.module.css";

gsap.registerPlugin(useGSAP);

const MOTION = "(prefers-reduced-motion: no-preference)";
const REDUCED = "(prefers-reduced-motion: reduce)";
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

/**
 * The hero <section> plus all of its GSAP motion. The markup inside is
 * server-rendered; elements are picked up through data-hero attributes.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const section = root.current;
      if (!section) return;

      const part = (name: string) => `[data-hero="${name}"]`;
      const mm = gsap.matchMedia(root);

      // xPercent owns the centring, so x is free for the parallax offset.
      const centrePhoto = () => gsap.set(part("photo"), { xPercent: -50, x: 0 });

      mm.add(REDUCED, () => {
        centrePhoto();
        gsap.set("[data-hero]", { autoAlpha: 1 });
      });

      mm.add(MOTION, () => {
        centrePhoto();
        gsap.set(part("name"), { autoAlpha: 1 });

        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .fromTo(
            part("letter"),
            { yPercent: 60, autoAlpha: 0 },
            { yPercent: 0, autoAlpha: 1, duration: 1, stagger: 0.08 },
            0,
          )
          .fromTo(
            part("photo"),
            { y: 80, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 1.2 },
            0.5,
          )
          .fromTo(
            part("left"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8 },
            1.1,
          )
          .fromTo(
            part("right"),
            { y: 24, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.8 },
            1.3,
          )
          .fromTo(
            part("hint"),
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.8 },
            1.8,
          );
      });

      mm.add(`${MOTION} and ${FINE_POINTER}`, () => {
        const ease = { duration: 0.8, ease: "power3.out" };
        const nameX = gsap.quickTo(part("name"), "x", ease);
        const nameY = gsap.quickTo(part("name"), "y", ease);
        const photoX = gsap.quickTo(part("photo"), "x", ease);

        const moveTo = (x: number, y: number) => {
          nameX(-14 * x);
          nameY(-8 * y);
          photoX(12 * x);
        };

        // Cursor position as -1..1 from the centre of the hero.
        const onMove = (event: PointerEvent) => {
          const box = section.getBoundingClientRect();
          moveTo(
            gsap.utils.clamp(-1, 1, ((event.clientX - box.left) / box.width) * 2 - 1),
            gsap.utils.clamp(-1, 1, ((event.clientY - box.top) / box.height) * 2 - 1),
          );
        };
        const onLeave = () => moveTo(0, 0);

        // On the window, not the section: the nav overlays the hero and would
        // otherwise swallow the pointer and snap everything back to centre.
        const page = document.documentElement;
        window.addEventListener("pointermove", onMove);
        page.addEventListener("pointerleave", onLeave);
        return () => {
          window.removeEventListener("pointermove", onMove);
          page.removeEventListener("pointerleave", onLeave);
        };
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" className={styles.hero}>
      {children}
    </section>
  );
}
