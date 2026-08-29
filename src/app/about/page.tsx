import type { Metadata } from "next";
import Link from "next/link";
import { MotionReveal } from "@/components/MotionReveal";
import { PageIntro } from "@/components/PageIntro";
import { focusAreas } from "@/data/focus-areas";

export const metadata: Metadata = {
  title: "About",
  description:
    "Copperfield is a business building products and services for health, lifestyle, careers, focus, and education.",
};

const values = [
  {
    title: "What we believe",
    body: "The best products solve real problems without getting in the way. We build for everyday use — not demos — and we care as much about how something feels as what it does.",
  },
  {
    title: "How we work",
    body: "Small team, short cycles, and a bias for shipping. We explore an idea, test it with real people, and refine until it earns a place in someone's routine.",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        label="About"
        title="Who we are"
        description="Copperfield is a business that designs and builds its own products — across health, lifestyle, careers, focus, and education."
      />

      <section className="border-y border-border bg-bg-elevated/50">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-24 md:grid-cols-2">
          {values.map((item, i) => (
            <MotionReveal key={item.title} delay={i * 80}>
              <h2 className="font-display text-2xl font-bold tracking-tight">
                {item.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-text-muted md:text-lg">
                {item.body}
              </p>
            </MotionReveal>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <MotionReveal>
          <p className="section-label">Focus areas</p>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight">
            Where we build
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-muted md:text-lg">
            These are the spaces we care about. Some products are live today;
            others are in development — all share the same standard of clarity
            and craft.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <MotionReveal key={area.slug} delay={i * 60}>
              <article className="interactive-card h-full p-6">
                <h3 className="font-display text-xl font-semibold text-text">
                  {area.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted">
                  {area.description}
                </p>
              </article>
            </MotionReveal>
          ))}
        </div>

        <MotionReveal className="mt-14">
          <Link href="/products" className="btn-ink">
            See our products
          </Link>
        </MotionReveal>
      </section>
    </>
  );
}
