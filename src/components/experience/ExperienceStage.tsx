"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useMotion } from "@/lib/motion";
import styles from "./experience.module.css";

export function ExperienceStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm) => {
    mm.add(MOTION, () => {
      gsap.from("[data-progress]", {
        scaleY: 0,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-timeline]",
          start: "top 70%",
          end: "bottom 70%",
          scrub: 0.5,
        },
      });

      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((card) => {
        gsap.from(card, {
          x: 40,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%", once: true },
        });
      });
    });
  });

  return (
    <section
      ref={root}
      id="experience"
      aria-labelledby="experience-title"
      className={styles.section}
    >
      {children}
    </section>
  );
}
