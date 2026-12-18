import { ChatWidget } from "@/components/chat/ChatWidget";
import { Contact } from "@/components/contact/Contact";
import { Experience } from "@/components/experience/Experience";
import { Hero } from "@/components/hero/Hero";
import { Nav } from "@/components/Nav";
import { Skills } from "@/components/skills/Skills";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Velox } from "@/components/velox/Velox";
import { Work } from "@/components/work/Work";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Velox />
        <Experience />
        <Skills />
        <Work />
        <Contact />
      </main>
      <ChatWidget />
      <SmoothScroll />
    </>
  );
}
