"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { qa } from "@/content/qa";
import { useReducedMotion } from "@/lib/browser";
import { tokensOf } from "./Answer";
import { ChatPanel } from "./ChatPanel";
import styles from "./chat.module.css";

const PILL_DELAY = 2000;
const TIP_DELAY = 4000;
const TIP_TIME = 5000;
const WORD_TIME = 60;
const TIP_KEY = "chat-tip-seen";

/** True the first time in a session. Storage can be blocked: then no tip. */
function claimTip() {
  try {
    if (sessionStorage.getItem(TIP_KEY)) return false;
    sessionStorage.setItem(TIP_KEY, "1");
    return true;
  } catch {
    return false;
  }
}

/** Optional extra: renders nothing on the server or without JavaScript. */
export function ChatWidget() {
  const reduced = useReducedMotion();
  const pill = useRef<HTMLButtonElement>(null);
  const opened = useRef(false);
  const [ready, setReady] = useState(false);
  const [tip, setTip] = useState(false);
  const [open, setOpen] = useState(false);
  const [asked, setAsked] = useState<number[]>([]);
  const [shown, setShown] = useState(0);

  const newest = asked.at(-1);
  const total = newest === undefined ? 0 : tokensOf(qa[newest]).length;
  const streaming = shown < total;

  useEffect(() => {
    const timers = [
      window.setTimeout(() => setReady(true), PILL_DELAY),
      window.setTimeout(() => {
        if (opened.current || !claimTip()) return;
        setTip(true);
        timers.push(window.setTimeout(() => setTip(false), TIP_TIME));
      }, TIP_DELAY),
    ];
    return () => timers.forEach((timer) => window.clearTimeout(timer));
  }, []);

  useEffect(() => {
    if (!streaming) return;
    const timer = window.setTimeout(() => setShown(shown + 1), WORD_TIME);
    return () => window.clearTimeout(timer);
  }, [streaming, shown]);

  const ask = (index: number) => {
    setAsked([...asked, index]);
    setShown(reduced ? Infinity : 0);
  };

  const openPanel = () => {
    opened.current = true;
    setTip(false);
    setOpen(true);
    if (asked.length === 0) ask(0);
  };

  const close = useCallback(() => setOpen(false), []);

  // The pill is only back in the page after the render that closes the panel.
  useEffect(() => {
    if (!open && opened.current) pill.current?.focus({ preventScroll: true });
  }, [open]);

  const jump = (hash: string) => {
    setOpen(false);
    window.history.pushState(null, "", hash);
    document.querySelector(hash)?.scrollIntoView();
  };

  if (!ready) return null;

  if (open) {
    return (
      <ChatPanel
        asked={asked}
        shown={shown}
        streaming={streaming}
        onAsk={ask}
        onClose={close}
        onJump={jump}
      />
    );
  }

  return (
    <div className={styles.closed}>
      {tip && (
        <p className={styles.tip}>Ask me anything · answers cite sources</p>
      )}
      <button
        ref={pill}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={false}
        onClick={openPanel}
        className={styles.pill}
      >
        <span aria-hidden="true" className={styles.dot} />
        Ask about Sanoj
      </button>
    </div>
  );
}
