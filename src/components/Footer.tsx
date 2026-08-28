import Link from "next/link";
import { Logo } from "@/components/Logo";
import { SITE_VERSION } from "@/lib/site-version";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-bg">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-14 sm:px-6 md:flex-row md:items-start md:justify-between">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
            Products and services for health, lifestyle, careers, focus, and
            education.
          </p>
        </div>

        <nav className="grid grid-cols-2 gap-x-12 gap-y-3 text-sm" aria-label="Footer">
          <Link
            href="/about"
            className="text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            About
          </Link>
          <Link
            href="/products"
            className="text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Products
          </Link>
          <a
            href="https://www.kigho.com/"
            target="_blank"
            rel="noreferrer"
            className="text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Kigho
          </a>
          <Link
            href="/contact"
            className="text-text-muted transition hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            Contact
          </Link>
        </nav>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-4 py-5 font-mono text-xs text-text-dim sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <span>© {new Date().getFullYear()} Copperfield</span>
          <span className="flex items-center gap-3">
            <span>v{SITE_VERSION}</span>
            <span aria-hidden>·</span>
            <span>copperfield.ie</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
