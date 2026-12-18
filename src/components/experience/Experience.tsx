import { SectionHeader } from "@/components/SectionHeader";
import { education, jobs } from "@/content/experience";
import { ExperienceStage } from "./ExperienceStage";
import styles from "./experience.module.css";

export function Experience() {
  return (
    <ExperienceStage>
      <div className={styles.container}>
        <SectionHeader
          id="experience-title"
          label="02 / Experience"
          title="Where I've worked"
          accent="text-gold-deep"
        />

        <div data-timeline className={styles.timeline}>
          <span aria-hidden="true" className={styles.line} />
          <span
            aria-hidden="true"
            data-progress
            className={`${styles.line} ${styles.progress}`}
          />
          <ol className={styles.jobs}>
            {jobs.map((job) => (
              <li key={`${job.company} ${job.start}`} className={styles.job}>
                <span aria-hidden="true" className={styles.dot} />
                <article data-card className={styles.card}>
                  <p className={`${styles.dates} ${styles.jobDates}`}>
                    <span>{job.start} –</span> <span>{job.end}</span>
                  </p>
                  <h3 className="font-display text-[clamp(22px,2.4vw,26px)] leading-tight font-bold">
                    {job.role}
                  </h3>
                  <p className="mt-1 font-semibold text-ink-soft">
                    {job.company}
                  </p>
                  <ul className={styles.points}>
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.education}>
          <h3 className="label text-gold-deep">Education</h3>
          <ul className="mt-5 grid gap-4 min-[860px]:grid-cols-2">
            {education.map((entry) => (
              <li key={entry.title}>
                <article
                  data-card
                  className={`${styles.card} ${styles.cardSmall}`}
                >
                  <p className={styles.dates}>
                    {entry.start} – {entry.end}
                  </p>
                  <h4 className="font-display text-lg leading-snug font-bold">
                    {entry.title}
                  </h4>
                  <p className="mt-1 text-[15px] font-semibold text-ink-soft">
                    {entry.school}
                  </p>
                  {entry.note && (
                    <p className="mt-2 text-[15px] text-ink-soft">
                      {entry.note}
                    </p>
                  )}
                </article>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </ExperienceStage>
  );
}
