import styles from "./hero.module.css";

/** Decorative orbit lines behind the name. Rotation is pure CSS. */
export function Rings() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-550 -550 1100 1100"
      fill="none"
      className={styles.rings}
    >
      <circle r="200" stroke="#2f7a6a" />
      <g className={styles.ringClockwise}>
        <circle
          r="300"
          stroke="#2f7a6a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="2 10"
        />
        <circle cx="-260" cy="-150" r="6" className="fill-gold" />
      </g>
      <g className={styles.ringCounter}>
        <circle r="420" stroke="#24685a" />
        <circle cx="364" cy="-210" r="5" className="fill-sage" />
      </g>
    </svg>
  );
}
