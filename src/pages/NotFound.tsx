/*
 * Han River Partners — 404 Not Found
 * Design: "The Manuscript" — matches the site aesthetic, no blue/slate gradient
 */
import { Link } from "wouter";

export default function NotFound() {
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

        <header className="mb-10">
          <h1
            className="text-[22px] sm:text-[24px] font-semibold tracking-tight"
            style={{ color: "#2c2c2c" }}
          >
            Page not found.
          </h1>
        </header>

        <p className="text-[17px] leading-[1.7] mb-12" style={{ color: "#2c2c2c" }}>
          The page you are looking for does not exist.
        </p>

        <hr className="border-t border-[#d4d0c8] mb-10" />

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
