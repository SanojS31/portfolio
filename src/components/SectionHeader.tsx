type Props = {
  id: string;
  label: string;
  /** Without the final full stop: it is added in the accent colour. */
  title: string;
  /** Text colour class for the label and the full stop. */
  accent: string;
};

export function SectionHeader({ id, label, title, accent }: Props) {
  return (
    <header>
      <p className={`label ${accent}`}>{label}</p>
      <h2
        id={id}
        className="mt-5 font-display text-[clamp(min(48px,13.3vw),6.2vw,88px)] leading-none font-extrabold tracking-[-0.02em]"
      >
        {title}
        <span className={accent}>.</span>
      </h2>
    </header>
  );
}
