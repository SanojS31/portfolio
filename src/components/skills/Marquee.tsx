import { skillGroups, type Skill } from "@/content/skills";
import { SkillLogo } from "./SkillLogo";
import styles from "./skills.module.css";

// Day-to-day tools that have a logo; monograms and "exposure" stay in the grid.
const logos = skillGroups
  .flatMap((group) => group.skills)
  .filter((skill) => skill.icon && !skill.exposure);
const half = Math.ceil(logos.length / 2);
const rows = [logos.slice(0, half), logos.slice(half)];

function Pills({ skills, copy }: { skills: Skill[]; copy?: boolean }) {
  return (
    <ul
      aria-hidden={copy}
      className={copy ? `${styles.pills} ${styles.copy}` : styles.pills}
    >
      {skills.map((skill) => (
        <li key={skill.name} className={styles.pill}>
          <SkillLogo skill={skill} reuse />
          {/* The logo already carries the name for screen readers. */}
          <span aria-hidden="true">{skill.name}</span>
        </li>
      ))}
    </ul>
  );
}

/** CSS only: without motion it is a single static, wrapped set of pills. */
export function Marquee() {
  return (
    <div className={styles.marquee}>
      {rows.map((skills) => (
        <div key={skills[0].name} className={styles.track}>
          <Pills skills={skills} />
          <Pills skills={skills} copy />
        </div>
      ))}
    </div>
  );
}
