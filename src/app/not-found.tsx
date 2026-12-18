import type { Metadata } from "next";
import Link from "next/link";
import { Rings } from "@/components/hero/Rings";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: `Page not found — ${profile.name}`,
};

export default function NotFound() {
  return (
    <main
      id="main"
      tabIndex={-1}
      className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden px-6 text-center outline-none"
    >
      <Rings />
      <h1 className="relative font-display text-[min(24vw,260px)] leading-none font-extrabold tracking-[-0.02em]">
        404<span className="text-gold">.</span>
      </h1>
      <p className="relative mt-6 text-lg leading-relaxed text-text-soft">
        This page doesn&apos;t exist, or it has moved.
      </p>
      <Link href="/" className="btn btn-gold relative mt-8">
        Back home
      </Link>
    </main>
  );
}
