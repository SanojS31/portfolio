import type { Skill } from "@/content/skills";
import styles from "./skills.module.css";

type Props = {
  skill: Skill;
  /** Point at the path already drawn in the grid instead of repeating it. */
  reuse?: boolean;
};

/** Simple Icons logo, or a monogram when the skill has none. */
export function SkillLogo({ skill, reuse }: Props) {
  if (!skill.icon) {
    return (
      <span role="img" aria-label={skill.name} className={styles.monogram}>
        {skill.monogram}
      </span>
    );
  }

  const id = `logo-${skill.icon.slug}`;

  return (
    <svg
      role="img"
      aria-label={skill.name}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={styles.logo}
    >
      {reuse ? <use href={`#${id}`} /> : <path id={id} d={skill.icon.path} />}
    </svg>
  );
}
