import type { Metadata } from "next";
import { IconArrow } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { PageIntro } from "@/components/PageIntro";
import { StickyProductShowcase } from "@/components/StickyProductShowcase";
import { focusAreas, products } from "@/data/focus-areas";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Copperfield products and services for health, lifestyle, careers, focus, and education — including Kigho.",
};

export default function ProductsPage() {
  return (
    <>
      <PageIntro
        label="Products"
        title="What we make"
        description="Copperfield builds its own products and services across five focus areas. Kigho is live today — more on the way."
      />

      <StickyProductShowcase product={products[0]} areas={focusAreas} />

      <section className="mx-auto w-full max-w-6xl px-4 pb-16 pt-4 sm:px-6 sm:pb-24">
        <MotionReveal>
          <p className="section-label">All focus areas</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
            What we&apos;re building for
          </h2>
        </MotionReveal>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <MotionReveal key={area.slug} delay={i * 60}>
              <article className="interactive-card flex h-full flex-col p-6">
                <h3 className="font-display text-xl font-semibold text-text">
                  {area.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-text-muted">
                  {area.description}
                </p>
                {area.slug === "careers" ? (
                  <a
                    href={products[0].href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Kigho — live now
                    <IconArrow />
                  </a>
                ) : (
                  <p className="mt-4 font-mono text-xs text-text-dim">In development</p>
                )}
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>
    </>
  );
}
