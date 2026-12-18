"use client";

import { useId, useState } from "react";
import type { Project } from "@/content/work";
import { useHydrated } from "@/lib/browser";
import { ScrollTrigger } from "@/lib/motion";
import styles from "./work.module.css";

/** Open in the server HTML, so without JavaScript nothing is hidden. */
export function ProjectDetails({ project }: { project: Project }) {
  const id = useId();
  const hydrated = useHydrated();
  const [open, setOpen] = useState(false);
  const expanded = open || !hydrated;

  return (
    <>
      <button
        type="button"
        aria-expanded={expanded}
        aria-controls={id}
        onClick={() => setOpen(!open)}
        className={styles.toggle}
      >
        <span>
          Stack &amp; details
          <span className="sr-only"> for {project.name}</span>
        </span>
        <span aria-hidden="true" className={styles.sign}>
          {expanded ? "−" : "+"}
        </span>
      </button>
      <div
        id={id}
        className={hydrated ? styles.fold : undefined}
        data-open={expanded || undefined}
        // Sections below have moved: let their scroll triggers know.
        onTransitionEnd={(event) => {
          if (event.target === event.currentTarget) ScrollTrigger.refresh();
        }}
      >
        <div className={styles.foldInner}>
          <ul aria-label="Tech stack" className={styles.stack}>
            {project.stack.map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
          <ul className={styles.facts}>
            {project.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
