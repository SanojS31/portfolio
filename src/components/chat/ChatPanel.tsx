"use client";

import { useEffect, useRef } from "react";
import { qa } from "@/content/qa";
import { Answer } from "./Answer";
import styles from "./chat.module.css";

type Props = {
  /** Indexes into qa, oldest first. */
  asked: number[];
  /** Visible tokens of the newest answer. */
  shown: number;
  streaming: boolean;
  onAsk: (index: number) => void;
  onClose: () => void;
  onJump: (hash: string) => void;
};

export function ChatPanel({
  asked,
  shown,
  streaming,
  onAsk,
  onClose,
  onJump,
}: Props) {
  const panel = useRef<HTMLDivElement>(null);
  const log = useRef<HTMLDivElement>(null);

  useEffect(() => {
    panel.current?.focus({ preventScroll: true });
  }, []);

  // On the document, so Esc and Tab also work after a click on the page.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;

      const items = panel.current.querySelectorAll<HTMLElement>("a, button");
      const first = items[0];
      const last = items[items.length - 1];
      const current = document.activeElement;
      const outside =
        current === panel.current || !panel.current.contains(current);

      if (outside || current === (event.shiftKey ? first : last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  // Follow the newest text as it streams in.
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [asked, shown]);

  return (
    <>
      <div aria-hidden="true" className={styles.backdrop} onClick={onClose} />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chat-title"
        tabIndex={-1}
        className={styles.panel}
      >
        <div className={styles.bar}>
          <div>
            <h2 id="chat-title" className="font-display text-lg font-bold">
              Ask about Sanoj
            </h2>
            <p className="mt-1 font-mono text-xs leading-normal text-mist">
              Answers are pre-written from my CV and projects
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className={styles.close}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M6 6l12 12M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div
          ref={log}
          role="log"
          aria-label="Conversation"
          aria-busy={streaming}
          className={styles.log}
        >
          {asked.map((question, index) => (
            <div key={index} className={styles.exchange}>
              <p className={styles.question}>{qa[question].question}</p>
              <Answer
                item={qa[question]}
                shown={index === asked.length - 1 ? shown : Infinity}
                onJump={onJump}
              />
            </div>
          ))}
        </div>

        <ul aria-label="Suggested questions" className={styles.chips}>
          {qa.map((item, index) => (
            <li key={item.question}>
              <button type="button" onClick={() => onAsk(index)}>
                {item.question}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
