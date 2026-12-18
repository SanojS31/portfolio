"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./nav.module.css";

const links = [
  { id: "velox", label: "Velox" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "work", label: "Work" },
  { id: "contact", label: "Contact" },
];

const SOLID_AFTER = 80;
/** Ignores the tiny back-and-forth of a finger resting on the screen. */
const MIN_MOVE = 6;

/**
 * Without JavaScript this is a plain bar at the top of the page. Once running
 * it becomes fixed, and the data attributes below drive nav.module.css:
 * data-solid (past the hero top), data-away (scrolling down), data-open (menu).
 */
export function Nav() {
  const header = useRef<HTMLElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const bar = header.current;
    if (!bar) return;
    let last = window.scrollY;

    const update = () => {
      const y = Math.max(0, window.scrollY);
      bar.toggleAttribute("data-solid", y > SOLID_AFTER);
      if (Math.abs(y - last) < MIN_MOVE && y > 0) return;
      bar.toggleAttribute("data-away", y > last && y > SOLID_AFTER);
      last = y;
    };

    bar.toggleAttribute("data-fixed", true);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  // The section crossing a line just above the middle of the screen is active.
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const entered = entries.find((entry) => entry.isIntersecting);
        if (entered) setActive(entered.target.id);
      },
      { rootMargin: "-45% 0px -55% 0px" },
    );
    for (const id of ["top", ...links.map((link) => link.id)]) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, []);

  // Rotating a phone can bring back the full row of links: drop the menu.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 640px)");
    const close = () => {
      if (wide.matches) menu.current?.hidePopover();
    };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  const items = links.map(({ id, label }) => (
    <li key={id}>
      <a
        href={`#${id}`}
        aria-current={active === id ? "location" : undefined}
        className={styles.link}
      >
        <span>{label}</span>
      </a>
    </li>
  ));

  return (
    <header
      ref={header}
      data-open={open ? "" : undefined}
      className={styles.header}
    >
      <nav aria-label="Main" className={styles.bar}>
        {/* Plain <a>: these are same-page anchors, scrolled smoothly by CSS. */}
        <a href="#top" className={styles.logo}>
          sanoj<span className="text-gold">.</span>s
        </a>
        <ul className={styles.row}>{items}</ul>

        {/* A popover opens, closes on Esc and returns focus by itself. */}
        <button
          type="button"
          popoverTarget="menu"
          aria-expanded={open}
          aria-controls="menu"
          className={styles.toggle}
        >
          {open ? "Close" : "Menu"}
        </button>
        <div
          ref={menu}
          id="menu"
          popover="auto"
          onToggle={(event) => setOpen(event.newState === "open")}
          onClick={(event) => {
            if ((event.target as Element).closest("a")) {
              event.currentTarget.hidePopover();
            }
          }}
          className={styles.menu}
        >
          <ul>{items}</ul>
        </div>
      </nav>
    </header>
  );
}
