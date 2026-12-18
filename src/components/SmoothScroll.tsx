"use client";

import { useEffect } from "react";

/**
 * Turns on smooth scrolling (see globals.css) once the page has loaded. Any
 * earlier, opening a link such as /#work starts a smooth scroll that the
 * start-up ScrollTrigger refresh cancels, leaving the visitor at the top.
 */
export function SmoothScroll() {
  useEffect(() => {
    const enable = () => {
      document.documentElement.dataset.smooth = "";
    };
    if (document.readyState === "complete") {
      enable();
      return;
    }
    window.addEventListener("load", enable, { once: true });
    return () => window.removeEventListener("load", enable);
  }, []);

  return null;
}
