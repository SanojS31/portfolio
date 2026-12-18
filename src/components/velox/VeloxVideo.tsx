"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { velox } from "@/content/velox";
import { useReducedMotion } from "@/lib/browser";
import styles from "./velox.module.css";

const VISIBLE = 0.4;
/** How far below the screen the video starts loading. The poster hides the wait. */
const NEAR = "50px";

/**
 * Loads when it comes near the screen and plays only while at least 40% is on
 * it. With reduced motion, or when the browser refuses autoplay, the poster gets
 * a play button instead.
 */
export function VeloxVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const [blocked, setBlocked] = useState(false);
  const [started, setStarted] = useState(false);
  const [near, setNear] = useState(false);
  const manual = reduced || blocked;

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: NEAR },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video || !near) return;
    // React does not write the muted attribute into the server HTML.
    video.muted = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio < VISIBLE) {
          video.pause();
        } else if (!manual) {
          video.play().catch((error: DOMException) => {
            if (error.name === "NotAllowedError") setBlocked(true);
          });
        }
      },
      { threshold: VISIBLE },
    );
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [near, manual]);

  const start = () => {
    const video = ref.current;
    if (!video) return;
    setStarted(true);
    // Set now as well, so the video can take focus from the leaving button.
    video.controls = true;
    video.focus();
    void video.play();
  };

  return (
    <figure data-velox="video">
      <div className={styles.frame}>
        {/* Shows until the video takes over, and without JavaScript. */}
        <Image
          src={velox.video.poster}
          alt=""
          fill
          unoptimized
          className="object-cover"
        />
        <video
          ref={ref}
          src={near ? velox.video.src : undefined}
          poster={near ? velox.video.poster : undefined}
          width={1280}
          height={800}
          muted
          loop
          playsInline
          preload="metadata"
          controls={manual && started}
          aria-label={velox.video.label}
          className={styles.video}
        />
        {manual && near && !started && (
          <button
            type="button"
            onClick={start}
            aria-label="Play the Velox demo"
            className={styles.play}
          >
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}
      </div>
      <figcaption className="mt-4 font-mono text-xs leading-normal text-mist">
        {velox.video.caption}
      </figcaption>
    </figure>
  );
}
