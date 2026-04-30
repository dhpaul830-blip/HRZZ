/*
 * Han River Partners — Home Page
 * Design: "The Manuscript"
 * - Font: Source Serif 4
 * - Background: #fbfaf7 (warm off-white)
 * - Text: #2c2c2c (dark ink)
 * - Muted: #6b5e4f
 * - Dividers: #d4d0c8
 * - Max-width: 640px centered column
 * - Zero animation, zero decoration
 *
 * Section order: Header → Introduction → People → Investments → Portfolio → Perspective → Footer
 */

import { Link } from "wouter";
import { portfolio, recentInvestmentNames, perspectiveEntries } from "@/data/portfolio";
import type { Founder } from "@/data/portfolio";

function FounderLinks({ founders }: { founders: Founder[] }) {
  return (
    <span style={{ color: "#6b5e4f" }}>
      {founders.map((f, i) => (
        <span key={f.name}>
          {i > 0 && (i === founders.length - 1 ? " and " : ", ")}
          {f.url ? (
            <a
              href={f.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
            >
              {f.name}
            </a>
          ) : (
            <span>{f.name}</span>
          )}
        </span>
      ))}
    </span>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: "#fbfaf7" }}>
      <main className="max-w-[640px] mx-auto px-5 sm:px-8 py-16 sm:py-24">

        {/* Header / Wordmark */}
        <header className="mb-16 sm:mb-20">
          <h1
            className="text-[22px] sm:text-[24px] font-semibold tracking-tight"
            style={{ color: "#2c2c2c" }}
          >
            Han River Partners
          </h1>
        </header>

        {/* Introduction */}
        <section className="mb-12 sm:mb-16 space-y-6">
          <p className="text-[17px] leading-[1.7]" style={{ color: "#2c2c2c" }}>
            We start from the premise that our maps are incomplete. The ones that matter most tend
            to appear in the margins, in markets, in cultures, in technical disciplines that the
            consensus has not yet priced correctly. That is where we look and where we work. Our
            perspective comes from living in those intersections firsthand: between Silicon Valley
            and Asia, between deep technology frontiers and consumer behavior, between the Korean
            experience of building from nothing and the American instinct for scale.
          </p>
          <p className="text-[17px] leading-[1.7]" style={{ color: "#2c2c2c" }}>
            Han River backs founders with disproportionate potential, people who carry a daring,
            often technical bet alongside a real understanding of how new behaviors take hold, of
            how societies adopt things, how markets absorb them, how products earn the kind of trust
            that compounds. Some of our best investments sit at the barbell ends of culture and
            technology. That combination, the instinct for both, is rare.
          </p>
          <p className="text-[17px] leading-[1.7]" style={{ color: "#2c2c2c" }}>
            The firm takes its name from the river at the center of one of the most consequential
            economic transformations in modern history. In seventy-five years, a society that had
            almost nothing produced Samsung, Coupang, Krafton, Naver, and a generation of founders
            who operate both locally and around the world and have set their targets on deeper, more
            ambitious goals. The pattern, technical depth forged under pressure, then applied at a
            global scale, is more than a regional story. It is a template for how the next
            generation of category-defining companies will emerge. We exist to find them early,
            wherever they are, and to back the ones who move beyond competition, the ones who intend
            to set the standard.
          </p>
        </section>

        <hr className="border-t border-[#d4d0c8] mb-12 sm:mb-16" />

        {/* People */}
        <section className="mb-12 sm:mb-16">
          <h2
            className="text-[20px] sm:text-[22px] font-semibold mb-8 sm:mb-10"
            style={{ color: "#2c2c2c" }}
          >
            People
          </h2>
          <ul className="space-y-2">
            {[
              { name: "Jeffrey Lee", url: "https://x.com/jeffdlee" },
              { name: "Young Chung", url: "https://www.linkedin.com/in/youngjchung" },
              { name: "Chris Koh", url: "https://www.linkedin.com/in/christopher-j-koh" },
              { name: "Sung Yoon", url: "https://www.linkedin.com/in/sung-yong-yoon-a1755a1" },
              { name: "Jin Ho Hur", url: "https://www.linkedin.com/in/hurxyz" },
              {
                name: "Josh Yoon",
                url: "https://www.linkedin.com/in/josh-joosun-yoon-b449544a/",
              },
              { name: "Francis Park", url: "https://www.linkedin.com/in/pmc0419" },
              { name: "Chang Baek", url: "https://www.linkedin.com/in/chbaek" },
              { name: "Timothy Im", url: "https://x.com/TimothyIm5" },
              { name: "Jeesung Lee", url: "https://www.linkedin.com/in/jeesung-lee-0b67b311a/" },
              { name: "Seul Lee", url: "https://www.linkedin.com/in/seul-lee-827817203/" },
              { name: "Erika Santana", url: null },
            ].map((person) => (
              <li key={person.name} className="text-[17px]">
                {person.url ? (
                  <a
                    href={person.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#2c2c2c] transition-colors duration-200"
                    style={{ color: "#2c2c2c" }}
                  >
                    {person.name}
                  </a>
                ) : (
                  <span style={{ color: "#2c2c2c" }}>{person.name}</span>
                )}
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-t border-[#d4d0c8] mb-12 sm:mb-16" />

        {/* Investments */}
        <section className="mb-12 sm:mb-16">
          <h2
            className="text-[20px] sm:text-[22px] font-semibold mb-8 sm:mb-10"
            style={{ color: "#2c2c2c" }}
          >
            Investments
          </h2>
          <div className="space-y-3">
            {recentInvestmentNames.map((name: string) => {
              const company = portfolio.find((c) => c.name === name);
              if (!company) return null;
              const slug = company.name.toLowerCase().replace(/[^a-z0-9]/g, "-");
              return (
                <div key={name}>
                  <Link
                    href={`/investments/${slug}`}
                    className="font-medium text-[17px] underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#2c2c2c] transition-colors duration-200"
                    style={{ color: "#2c2c2c" }}
                  >
                    {company.name}
                  </Link>
                </div>
              );
            })}
          </div>
        </section>

        <hr className="border-t border-[#d4d0c8] mb-12 sm:mb-16" />

        {/* Portfolio */}
        <section className="mb-12 sm:mb-16">
          <h2
            className="text-[20px] sm:text-[22px] font-semibold mb-3"
            style={{ color: "#2c2c2c" }}
          >
            Portfolio
          </h2>
          <p className="text-[16px] mb-8" style={{ color: "#6b5e4f" }}>
            Companies we are in business with.
          </p>
          <ul className="space-y-3">
            {portfolio.map((company) => (
              <li key={company.name} className="text-[17px] leading-[1.6]">
                {company.website ? (
                  <a
                    href={company.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#2c2c2c] transition-colors duration-200"
                    style={{ color: "#2c2c2c" }}
                  >
                    {company.name}
                  </a>
                ) : (
                  <span className="font-medium" style={{ color: "#2c2c2c" }}>
                    {company.name}
                  </span>
                )}
                <span style={{ color: "#6b5e4f" }}>, </span>
                <FounderLinks founders={company.founders} />
              </li>
            ))}
          </ul>
        </section>

        <hr className="border-t border-[#d4d0c8] mb-12 sm:mb-16" />

        {/* Perspective */}
        <section className="mb-12 sm:mb-16">
          <h2
            className="text-[20px] sm:text-[22px] font-semibold mb-8 sm:mb-10"
            style={{ color: "#2c2c2c" }}
          >
            Perspective
          </h2>
          <div className="space-y-6">
            {perspectiveEntries.map((entry) => (
              <div key={entry.slug}>
                <Link
                  href={`/perspective/${entry.slug}`}
                  className="font-medium underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#2c2c2c] transition-colors duration-200"
                  style={{ color: "#2c2c2c" }}
                >
                  {entry.title}
                </Link>
                <p className="text-[15px] mt-1" style={{ color: "#6b5e4f" }}>
                  {entry.subtitle}
                </p>
              </div>
            ))}
          </div>
        </section>

        <hr className="border-t border-[#d4d0c8] mb-12 sm:mb-16" />

        {/* Footer */}
        <footer className="pb-16">
          <a
            href="mailto:contact@hanriver.com"
            className="text-[16px] underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
            style={{ color: "#6b5e4f" }}
          >
            contact@hanriver.com
          </a>
        </footer>

      </main>
    </div>
  );
}
