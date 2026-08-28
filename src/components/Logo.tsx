import Link from "next/link";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-accent-strong text-sm font-bold text-bg ${className}`}
      aria-hidden
    >
      C
    </span>
  );
}

export function Logo() {
  return (
    <Link
      href="/"
      className="group flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <LogoMark />
      <span className="font-display text-base font-semibold tracking-tight text-text">
        Copperfield
      </span>
    </Link>
  );
}
