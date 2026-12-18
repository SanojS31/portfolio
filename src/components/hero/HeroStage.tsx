"use client";

import { useRef, type ReactNode } from "react";
import { FINE_POINTER, gsap, MOTION, useMotion } from "@/lib/motion";
import styles from "./hero.module.css";

const part = (name: string) => `[data-hero="${name}"]`;

/**
 * The hero <section> plus all of its GSAP motion. The markup inside is
 * server-rendered; elements are picked up through data-hero attributes.
 */
export function HeroStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm, section) => {
    mm.add(MOTION, () => {
      // xPercent owns the centring, so x is free for the parallax offset.
      gsap.set(part("photo"), { xPercent: -50, x: 0 });

      gsap
        .timeline({ defaults: { ease: "power3.out", duration: 0.8 } })
        .from(
          part("letter"),
          { yPercent: 60, opacity: 0, duration: 1, stagger: 0.08 },
          0,
        )
        .from(part("photo"), { y: 80, opacity: 0, duration: 1.2 }, 0.5)
        .from(part("left"), { y: 24, opacity: 0 }, 1.1)
        .from(part("right"), { y: 24, opacity: 0 }, 1.3)
        .from(part("hint"), { opacity: 0 }, 1.8);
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
  }, { eager: true });

  return (
    <section ref={root} id="top" className={styles.hero}>
      {children}
    </section>
  );
}
