"use client";

import { useRef, type ReactNode } from "react";
import {
  gsap,
  MOTION,
  ScrollTrigger,
  useMotion,
  useRefreshAfterFold,
} from "@/lib/motion";
import styles from "./work.module.css";

export function WorkStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useRefreshAfterFold();

  useMotion(root, (mm) => {
    mm.add(MOTION, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-project]");
      gsap.set(cards, { y: 32, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: "top 88%",
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            y: 0,
            opacity: 1,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
          }),
      });
    });
  });

  return (
    <section
      ref={root}
      id="work"
      aria-labelledby="work-title"
      className={styles.section}
    >
      {children}
    </section>
  );
}
