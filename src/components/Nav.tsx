const links = [
  { href: "#velox", label: "Velox" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
];

export function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className="flex flex-wrap items-center justify-between gap-x-6 px-6 py-5 min-[860px]:px-[clamp(24px,2.5vw,64px)]"
      >
        {/* Plain <a>: these are same-page anchors, scrolled smoothly by CSS. */}
        <a
          href="#top"
          className="py-2 font-display text-[22px] leading-none font-extrabold text-pearl"
        >
          sanoj<span className="text-gold">.</span>s
        </a>
        <ul className="flex w-full justify-between min-[560px]:w-auto min-[560px]:gap-6 min-[860px]:gap-8">
          {links.map(({ href, label }) => (
            <li key={href}>
              <a
                href={href}
                className="block py-2 text-sm font-medium min-[560px]:text-[15px] text-text-soft transition-colors hover:text-pearl"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
