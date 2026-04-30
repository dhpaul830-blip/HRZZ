/*
 * Han River Partners — Perspective Essay Subpage
 * Design: "The Manuscript"
 * - Displays a single essay in the same manuscript style
 * - Route: /perspective/:slug
 */

import { Link, useParams } from "wouter";
import { perspectiveEssays } from "@/data/thinking";

export default function PerspectiveEssay() {
  const { slug } = useParams<{ slug: string }>();
  const essay = perspectiveEssays.find((e) => e.slug === slug);

  if (!essay) {
    return (
      <div className="min-h-screen" style={{ background: "#fbfaf7" }}>
        <main className="max-w-[640px] mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <Link
            href="/"
            className="text-[15px] underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
            style={{ color: "#6b5e4f" }}
          >
            Han River Partners
          </Link>
          <p className="mt-8" style={{ color: "#2c2c2c" }}>
            Essay not found.
          </p>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen" style={{ background: "#fbfaf7" }}>
      <main className="max-w-[640px] mx-auto px-5 sm:px-8 py-16 sm:py-24">

        <nav className="mb-12 sm:mb-16">
          <Link
            href="/"
            className="text-[15px] underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
            style={{ color: "#6b5e4f" }}
          >
            Han River Partners
          </Link>
        </nav>

        <header className="mb-10 sm:mb-12">
          <h1
            className="text-[22px] sm:text-[24px] font-semibold tracking-tight"
            style={{ color: "#2c2c2c" }}
          >
            {essay.title}
          </h1>
          {essay.subtitle && (
            <p className="mt-3 text-[15px] italic" style={{ color: "#6b5e4f" }}>
              {essay.subtitle}
            </p>
          )}
        </header>

        <section className="space-y-6 mb-12">
          {essay.paragraphs.map((p: string, i: number) => (
            <p key={i} className="text-[17px] leading-[1.7]" style={{ color: "#2c2c2c" }}>
              {p}
            </p>
          ))}
        </section>

        <hr className="border-t border-[#d4d0c8] mb-10 sm:mb-12" />

        <footer className="pb-16">
          <Link
            href="/"
            className="text-[15px] underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
            style={{ color: "#6b5e4f" }}
          >
            Back
          </Link>
        </footer>

      </main>
    </div>
  );
}
