"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useMotion } from "@/lib/motion";
import styles from "./velox.module.css";

const once = (trigger: string) => ({ trigger, start: "top 82%", once: true });

/** The section element and its one-time entrance. */
export function VeloxStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm) => {
    mm.add(MOTION, () => {
      const base = { opacity: 0, duration: 0.9, ease: "power3.out" };

      gsap.from("[data-velox=intro] > *", {
        ...base,
        y: 28,
        stagger: 0.12,
        scrollTrigger: once("[data-velox=intro]"),
      });
      gsap.from("[data-velox=video]", {
        ...base,
        scale: 0.96,
        scrollTrigger: once("[data-velox=video]"),
      });
      gsap.from("[data-velox=tabs]", {
        ...base,
        y: 28,
        scrollTrigger: once("[data-velox=tabs]"),
      });
    });
  });

  return (
    <section
      ref={root}
      id="velox"
      aria-labelledby="velox-title"
      className={styles.section}
    >
      {children}
    </section>
  );
}
