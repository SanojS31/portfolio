import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";

// Placeholders so the anchor links work. Replaced in later phases.
const upcoming = [
  { id: "velox", title: "Velox" },
  { id: "work", title: "Work" },
  { id: "contact", title: "Contact" },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        {upcoming.map(({ id, title }) => (
          <section
            key={id}
            id={id}
            className="min-h-[70svh] border-t border-line px-6 py-24 md:px-9"
          >
            <h2 className="label text-mist">{title}</h2>
          </section>
        ))}
      </main>
    </>
  );
}
