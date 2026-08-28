import type { ReactNode } from "react";
import { MotionReveal } from "@/components/MotionReveal";

export function PageIntro({
  label,
  title,
  description,
  children,
  hero = false,
}: {
  label: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
  hero?: boolean;
}) {
  return (
    <section
      className={`relative overflow-hidden px-4 sm:px-6 ${
        hero ? "border-b border-border pb-20 pt-16 sm:pb-28 sm:pt-24" : "page-intro mx-auto w-full max-w-6xl pb-16 pt-16 sm:py-24"
      }`}
    >
      {hero ? (
        <>
          <div
            className="hero-glow-orb -top-32 left-1/2 h-96 w-96 -translate-x-1/2 bg-accent-dim/30"
            aria-hidden
          />
          <div
            className="hero-glow-orb top-20 right-0 h-64 w-64 bg-accent/10"
            aria-hidden
          />
        </>
      ) : null}

      <div className={`relative ${hero ? "mx-auto max-w-6xl" : ""}`}>
        <MotionReveal>
          <p className="section-label">{label}</p>
          <h1
            className={`mt-5 font-display font-bold tracking-tight ${
              hero
                ? "max-w-4xl text-4xl sm:text-5xl md:text-6xl lg:text-7xl"
                : "max-w-3xl text-4xl sm:text-5xl"
            }`}
          >
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted md:text-xl">
            {description}
          </p>
          {children}
        </MotionReveal>
      </div>
    </section>
  );
}
