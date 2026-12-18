import type { MouseEvent, ReactNode } from "react";
import type { QA, Source } from "@/content/qa";
import styles from "./chat.module.css";

/** Words and [n] markers, in order. One is revealed per tick. */
export const tokensOf = (item: QA) => item.answer.split(" ");

type LinkProps = {
  source: Source;
  onJump: (hash: string) => void;
  className?: string;
  label?: string;
  children: ReactNode;
};

function SourceLink({ source, onJump, className, label, children }: LinkProps) {
  if (!source.href.startsWith("#")) {
    return (
      <a
        href={source.href}
        target="_blank"
        rel="noopener"
        className={className}
        aria-label={label && `${label} (opens in a new tab)`}
      >
        {children}
      </a>
    );
  }

  const onClick = (event: MouseEvent) => {
    event.preventDefault();
    onJump(source.href);
  };
  return (
    <a
      href={source.href}
      onClick={onClick}
      className={className}
      aria-label={label}
    >
      {children}
    </a>
  );
}

type Props = {
  item: QA;
  /** How many tokens are visible; the sources follow once all are. */
  shown: number;
  onJump: (hash: string) => void;
};

export function Answer({ item, shown, onJump }: Props) {
  const tokens = tokensOf(item);

  return (
    <div className={styles.answer}>
      <p>
        {tokens.slice(0, shown).map((token, index) => {
          // "[2]," is a citation chip followed by punctuation.
          const cite = token.match(/^\[(\d+)\](.*)$/);
          const source = cite && item.sources[Number(cite[1]) - 1];
          if (!cite || !source) return `${index ? " " : ""}${token}`;
          return (
            <span key={index} className="whitespace-nowrap">
              {" "}
              <SourceLink
                source={source}
                onJump={onJump}
                className={styles.cite}
                label={`Source ${cite[1]}: ${source.label}`}
              >
                [{cite[1]}]
              </SourceLink>
              {cite[2]}
            </span>
          );
        })}
      </p>
      {shown >= tokens.length && (
        <div className={styles.sources}>
          <p className="label">Sources</p>
          <ol>
            {item.sources.map((source, index) => (
              <li key={source.href}>
                <SourceLink source={source} onJump={onJump}>
                  <span className="font-mono text-gold-deep">[{index + 1}]</span>{" "}
                  <span className={styles.sourceName}>{source.label}</span>
                  {!source.href.startsWith("#") && (
                    <>
                      {" "}
                      <span aria-hidden="true">↗</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </>
                  )}
                </SourceLink>
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
