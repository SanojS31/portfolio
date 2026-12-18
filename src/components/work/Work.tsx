import { SectionHeader } from "@/components/SectionHeader";
import { projects, work } from "@/content/work";
import { ProjectDetails } from "./ProjectDetails";
import { WorkStage } from "./WorkStage";
import styles from "./work.module.css";

export function Work() {
  return (
    <WorkStage>
      <div className={styles.container}>
        <div className={styles.header}>
          <SectionHeader
            id="work-title"
            label={work.label}
            title={work.heading}
            accent="text-gold-deep"
          />
          <p className="max-w-[360px] text-[17px] leading-relaxed text-balance text-ink-soft">
            {/* Never break a line inside "e-commerce". */}
            {work.intro.split(/(e-commerce)/).map((part, index) =>
              index % 2 ? (
                <span key={index} className="whitespace-nowrap">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </p>
        </div>

        <ul className={styles.grid}>
          {projects.map((project, index) => (
            // GSAP moves the <li>, CSS hover moves the card inside it.
            <li key={project.name} data-project>
              <article className={styles.card}>
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm text-gold-deep">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.tag}>{project.kind}</span>
                </div>
                <h3 className="mt-6 font-display text-[28px] leading-tight font-bold">
                  {project.name}
                </h3>
                <p className="mt-3 leading-normal text-ink-soft">
                  {project.desc}
                </p>

                <ProjectDetails project={project} />

                {project.links.length > 0 && (
                  <ul className={styles.links}>
                    {project.links.map((link) => (
                      <li key={link.href}>
                        <a href={link.href} target="_blank" rel="noopener">
                          {link.label} <span aria-hidden="true">↗</span>
                          <span className="sr-only">
                            ({project.name}, opens in a new tab)
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </li>
          ))}
        </ul>
      </div>
    </WorkStage>
  );
}
