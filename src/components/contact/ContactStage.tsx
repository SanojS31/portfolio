"use client";

import { useRef, type ReactNode } from "react";
import { gsap, MOTION, useMotion } from "@/lib/motion";

export function ContactStage({ children }: { children: ReactNode }) {
  const root = useRef<HTMLElement>(null);

  useMotion(root, (mm) => {
    mm.add(MOTION, () => {
      gsap.from("[data-word]", {
        yPercent: 60,
        opacity: 0,
        duration: 0.9,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: { trigger: "#contact-title", start: "top 85%", once: true },
      });
    });
  });

  return (
    <section
      ref={root}
      id="contact"
      aria-labelledby="contact-title"
      className="overflow-x-clip bg-emerald px-6 pt-[clamp(80px,9vw,110px)] pb-[70px] text-center"
    >
      {children}
    </section>
  );
}
