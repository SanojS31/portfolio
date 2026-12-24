import { SectionHeader } from "@/components/SectionHeader";
import { profile } from "@/content/profile";
import { velox } from "@/content/velox";
import { VeloxStage } from "./VeloxStage";
import { VeloxTabs } from "./VeloxTabs";
import { VeloxVideo } from "./VeloxVideo";
import styles from "./velox.module.css";

export function Velox() {
  return (
    <VeloxStage>
      <div className={styles.container}>
        <div className={styles.top}>
          <div data-velox="intro">
            <SectionHeader
              id="velox-title"
              label={velox.label}
              title={velox.heading}
              accent="text-gold"
            />
            <p className="mt-6 max-w-[480px] text-lg leading-relaxed text-text-soft">
              {velox.intro}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={profile.links.veloxLive}
                target="_blank"
                rel="noopener"
                className="btn btn-gold"
              >
                {velox.liveText}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
              <a
                href={profile.links.veloxRepo}
                target="_blank"
                rel="noopener"
                className="btn btn-outline"
              >
                {velox.repoText}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
            <p className="mt-3 text-sm text-text-soft">{velox.demoLogin}</p>
          </div>
          <VeloxVideo />
        </div>
        <VeloxTabs />
      </div>
    </VeloxStage>
  );
}
