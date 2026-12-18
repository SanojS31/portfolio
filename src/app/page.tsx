import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";
import { Skills } from "@/components/skills/Skills";

// Keeps the anchor links working until the real section is built.
function Placeholder({
  id,
  title,
  className = "",
}: {
  id: string;
  title: string;
  className?: string;
}) {
  return (
    <section
      id={id}
      className={`min-h-[70svh] border-t border-line px-6 py-24 min-[860px]:px-9 ${className}`}
    >
      <h2 className="label text-mist">{title}</h2>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Placeholder id="velox" title="Velox" className="bg-emerald-deep" />
        <Experience />
        <Skills />
        <Placeholder id="work" title="Work" />
        <Placeholder id="contact" title="Contact" />
      </main>
    </>
  );
}
