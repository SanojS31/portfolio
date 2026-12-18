import { SectionHeader } from "@/components/SectionHeader";
import { skillGroups, skillsIntro } from "@/content/skills";
import { Marquee } from "./Marquee";
import { SkillLogo } from "./SkillLogo";
import { SkillsStage } from "./SkillsStage";
import styles from "./skills.module.css";

export function Skills() {
  return (
    <SkillsStage>
      <div className={styles.container}>
        <SectionHeader
          id="skills-title"
          label="03 / Toolkit"
          title="Tools I build with"
          accent="text-gold"
        />
        <p className="mt-6 text-lg text-text-soft">{skillsIntro}</p>
      </div>

      <Marquee />

      <div className={`${styles.container} ${styles.groups}`}>
        {skillGroups.map((group) => (
          <div key={group.title} className={styles.group}>
            <div>
              <h3 className="font-display text-xl font-bold">{group.title}</h3>
              {group.note && (
                <p className="mt-2 text-sm leading-normal text-mist">
                  {group.note}
                </p>
              )}
            </div>
            <ul className={styles.grid}>
              {group.skills.map((skill) => (
                // GSAP moves the <li>, CSS hover moves the tile inside it.
                <li key={skill.name} data-tile>
                  <div className={styles.tile}>
                    <SkillLogo skill={skill} />
                    <span aria-hidden="true" className="text-sm leading-tight">
                      {skill.name}
                    </span>
                    {skill.exposure && (
                      <span className={styles.exposure}>Exposure</span>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </SkillsStage>
  );
}
