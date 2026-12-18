import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { ContactStage } from "./ContactStage";

const newTab = <span className="sr-only"> (opens in a new tab)</span>;

export function Contact() {
  const words = contact.heading.split(" ");

  return (
    <ContactStage>
      <p className="label text-gold">{contact.label}</p>
      <h2
        id="contact-title"
        className="mx-auto mt-5 max-w-[1240px] font-display text-[clamp(min(48px,10.4vw),7vw,96px)] leading-[1.02] font-extrabold tracking-[-0.02em]"
      >
        {/* The spaces stay outside the inline-blocks so the lines can wrap. */}
        {words.map((word) => (
          <span key={word}>
            <span data-word className="inline-block">
              {word}
            </span>{" "}
          </span>
        ))}
        <span data-word className="inline-block text-gold">
          {contact.headingAccent}
        </span>
      </h2>
      <p className="mx-auto mt-7 max-w-[520px] text-lg leading-relaxed text-text-soft">
        {contact.intro}
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-3">
        <a
          href={profile.links.linkedin}
          target="_blank"
          rel="noopener"
          className="btn btn-gold"
        >
          Message on LinkedIn{newTab}
        </a>
        <a href={`mailto:${profile.email}`} className="btn btn-outline">
          Email me
        </a>
        <a
          href={profile.links.github}
          target="_blank"
          rel="noopener"
          className="btn btn-outline"
        >
          GitHub{newTab}
        </a>
      </div>
      <footer className="mt-[clamp(72px,9vw,120px)] font-mono text-xs text-mist">
        {contact.footer}
      </footer>
    </ContactStage>
  );
}
