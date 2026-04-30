/*
 * Han River Partners — Investment Memo Subpage
 * Design: "The Manuscript"
 * - Conviction-style launch post: flowing narrative prose, byline, no section headings
 * - Route: /investments/:slug
 */

import { Link, useParams } from "wouter";
import { investmentMemos } from "@/data/memos";
import { portfolio } from "@/data/portfolio";

export default function InvestmentMemo() {
  const { slug } = useParams<{ slug: string }>();
  const memo = investmentMemos.find((m) => m.slug === slug);

  if (!memo) {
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
            Memo not found.
          </p>
        </main>
      </div>
    );
  }

  const company = portfolio.find((c) => c.name === memo.companyName);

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
            className="text-[18px] sm:text-[20px] font-semibold tracking-[0.08em] uppercase"
            style={{ color: "#2c2c2c" }}
          >
            Investing in {memo.companyName}
          </h1>
          <p className="mt-3 text-[15px] italic" style={{ color: "#6b5e4f" }}>
            {memo.byline}
          </p>
        </header>

        <section className="space-y-6 mb-12">
          {memo.paragraphs.map((p: string, i: number) => (
            <p key={i} className="text-[17px] leading-[1.7]" style={{ color: "#2c2c2c" }}>
              {p}
            </p>
          ))}
        </section>

        <hr className="border-t border-[#d4d0c8] mb-10 sm:mb-12" />

        {company && (
          <div className="mb-8 text-[15px]" style={{ color: "#6b5e4f" }}>
            {company.founders.map((f, i) => (
              <span key={f.name}>
                {i > 0 && (i === company.founders.length - 1 ? " and " : ", ")}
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
          </div>
        )}

        {company?.website && (
          <div className="mb-16 text-[15px]">
            <a
              href={company.website}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#d4d0c8] underline-offset-2 hover:decoration-[#6b5e4f] transition-colors duration-200"
              style={{ color: "#6b5e4f" }}
            >
              {company.website.replace("https://", "")}
            </a>
          </div>
        )}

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
