"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { velox, veloxTabs } from "@/content/velox";
import { useHydrated } from "@/lib/browser";
import { gsap, MOTION, useMotion, useRefreshAfterFold } from "@/lib/motion";
import styles from "./velox.module.css";

const LINE_GAP = 0.48;
const HOLD = 3.2;

const tabId = (id: string) => `velox-tab-${id}`;
const panelId = (id: string) => `velox-panel-${id}`;

/**
 * DM Mono has no arrows or ticks, so they come from a fallback font of another
 * width. A fixed-width box keeps the columns after them aligned.
 */
function LogText({ text }: { text: string }) {
  if (!/^[→←✓✗]/.test(text)) return text;
  return (
    <>
      <span className={styles.mark}>{text[0]}</span>
      {text.slice(1)}
    </>
  );
}

/**
 * The server HTML shows every panel, one after the other, so nothing depends
 * on JavaScript. Once hydrated the panels share one grid cell, which is as
 * tall as the tallest, so switching tabs never moves the page.
 */
export function VeloxTabs() {
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const autoAdvance = useRef(true);
  const [active, setActive] = useState(0);
  const hydrated = useHydrated();

  useRefreshAfterFold();

  useMotion(
    root,
    (mm, element) => {
      if (!hydrated) return;

      mm.add(MOTION, () => {
        const panel = `#${panelId(veloxTabs[active].id)}`;
        const log = gsap
          .timeline({ paused: true })
          .from(
            `${panel} [data-line]`,
            {
              x: -10,
              opacity: 0,
              duration: 0.35,
              ease: "power2.out",
              stagger: LINE_GAP,
            },
            0.2,
          )
          .call(
            () => {
              if (autoAdvance.current) {
                setActive((index) => (index + 1) % veloxTabs.length);
              }
            },
            undefined,
            `+=${HOLD}`,
          );

        // Types and advances only while the terminal is on screen.
        const observer = new IntersectionObserver(
          ([entry]) => (entry.isIntersecting ? log.play() : log.pause()),
          { rootMargin: "-15% 0px" },
        );
        observer.observe(element.querySelector(`${panel} pre`) ?? element);
        return () => observer.disconnect();
      });
    },
    { dependencies: [active, hydrated] },
  );

  const select = (index: number) => {
    autoAdvance.current = false;
    setActive(index);
  };

  const onKeyDown = (event: KeyboardEvent, index: number) => {
    const last = veloxTabs.length - 1;
    const target = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key];
    if (target === undefined) return;

    event.preventDefault();
    select(target);
    tabs.current[target]?.focus();
  };

  return (
    <div ref={root} data-velox="tabs" className={styles.tabs}>
      <div role="tablist" aria-label="How Velox works" className={styles.tablist}>
        {veloxTabs.map((tab, index) => (
          <button
            key={tab.id}
            ref={(node) => {
              tabs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={tabId(tab.id)}
            aria-controls={panelId(tab.id)}
            aria-selected={index === active}
            tabIndex={index === active ? 0 : -1}
            onClick={() => select(index)}
            onKeyDown={(event) => onKeyDown(event, index)}
            className={styles.tab}
          >
            <span className={styles.number}>0{index + 1}</span>
            {tab.label}
          </button>
        ))}
      </div>

      <div className={hydrated ? styles.stacked : styles.panels}>
        {veloxTabs.map((tab, index) => (
          <div
            key={tab.id}
            role="tabpanel"
            id={panelId(tab.id)}
            aria-labelledby={tabId(tab.id)}
            tabIndex={0}
            data-inactive={(hydrated && index !== active) || undefined}
            className={styles.panel}
          >
            <div>
              <h3 className="font-display text-[clamp(26px,3vw,34px)] leading-[1.15] font-bold">
                {tab.title}
              </h3>
              <p className="mt-4 max-w-[520px] text-[17px] leading-relaxed text-text-soft">
                {tab.desc}
              </p>
              <ul className={styles.bullets}>
                {tab.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>

            <div className={styles.terminal}>
              <p className={styles.bar}>
                <span>{velox.logTitle}</span>
                <span>{tab.label}</span>
              </p>
              {/* Scrolls sideways on phones, so the keyboard must reach it. */}
              <pre
                role="group"
                aria-label={`${tab.label} log`}
                tabIndex={0}
                className={styles.log}
              >
                {tab.log.map((line) => (
                  <span key={line.text} data-line className={styles[line.type]}>
                    <LogText text={line.text} />
                  </span>
                ))}
              </pre>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
