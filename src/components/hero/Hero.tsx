import Image from "next/image";
import { profile } from "@/content/profile";
import { HeroStage } from "./HeroStage";
import { Rings } from "./Rings";
import styles from "./hero.module.css";

const LETTERS = [..."SANOJ"];

export function Hero() {
  // "Full Stack Developer" -> "Full Stack" / "Developer"
  const split = profile.role.lastIndexOf(" ");

  return (
    <HeroStage>
      <Rings />

      <h1 data-hero="name" aria-label={profile.name} className={styles.name}>
        {LETTERS.map((letter) => (
          <span
            key={letter}
            data-hero="letter"
            aria-hidden="true"
            className="inline-block"
          >
            {letter}
          </span>
        ))}
      </h1>

      <div data-hero="photo" className={styles.photo}>
        <Image
          src="/sanoj.webp"
          alt={`Portrait of ${profile.name}`}
          width={1254}
          height={1240}
          preload
          fetchPriority="high"
          sizes="(min-width: 1286px) 720px, (min-width: 860px) 56vw, min(106vw, 425px)"
          className="size-full"
        />
      </div>

      <div data-hero="left" className={`${styles.side} ${styles.left}`}>
        <p className="font-display text-[length:var(--title-size)] leading-[1.1] font-bold">
          <span className="block">{profile.role.slice(0, split)}</span>
          <span className="block text-gold">{profile.role.slice(split + 1)}</span>
        </p>
        <p className="mt-4 font-mono text-sm text-mist">{profile.stackLine}</p>
        <p className="mt-3 max-w-[300px] text-[15px] leading-normal text-text-soft">
          {profile.summary}
        </p>
      </div>

      <div data-hero="right" className={`${styles.side} ${styles.right}`}>
        <p className="flex items-center gap-3 font-mono text-sm">
          <span aria-hidden="true" className={styles.pulse} />
          {profile.openTo}
        </p>
        <div className={styles.actions}>
          <a href="#velox" className="btn btn-gold">
            See Velox
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener"
            className="btn btn-outline"
          >
            Resume<span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>
      </div>

      <p data-hero="hint" className={`label text-mist ${styles.hint}`}>
        Scroll to explore <span aria-hidden="true">↓</span>
      </p>
    </HeroStage>
  );
}
