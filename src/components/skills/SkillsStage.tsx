"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, ScrollTrigger, useMotion } from "@/lib/motion";
import styles from "./skills.module.css";

export function SkillsStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm) => {
    mm.add(MOTION, () => {
      const tiles = gsap.utils.toArray<HTMLElement>("[data-tile]");
      gsap.set(tiles, { y: 20, opacity: 0 });
      ScrollTrigger.batch(tiles, {
        start: "top 90%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.04,
          }),
      });
    });
  });

  return (
    <section
      ref={root}
      id="skills"
      aria-labelledby="skills-title"
      className={styles.section}
    >
      {children}
    </section>
  );
}
