import Link from "next/link";
import { IconArrow } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";
import { PageIntro } from "@/components/PageIntro";
import { StickyProductShowcase } from "@/components/StickyProductShowcase";
import { focusAreas, products } from "@/data/focus-areas";

const kigho = products[0];

export function HomePage() {
  return (
    <>
      <PageIntro
        hero
        label="Products & services"
        title={
          <>
            Clear thinking.
            <br />
            <span className="text-gradient">Careful making.</span>
          </>
        }
        description="We build products and services for health, lifestyle, careers, focus, and education — tools people actually want to use."
      >
        <div className="mt-10 flex flex-wrap gap-4">
          <Link href="/products" className="btn-primary">
            See our products
          </Link>
          <Link href="/about" className="btn-secondary">
            Who we are
          </Link>
        </div>
      </PageIntro>

      <section
        className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
        aria-labelledby="focus-heading"
      >
        <MotionReveal>
          <p className="section-label">What we build</p>
          <h2
            id="focus-heading"
            className="mt-4 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl"
          >
            Useful products for the parts of life that matter most.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-muted">
            Copperfield designs and ships its own tools — starting with the areas
            below and growing from there.
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => (
            <MotionReveal key={area.slug} delay={i * 70}>
              <article className="interactive-card group h-full p-6">
                <span className="font-mono text-xs text-accent/80">{area.slug}</span>
                <h3 className="mt-3 font-display text-xl font-semibold">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-text-muted sm:text-base">
                  {area.description}
                </p>
              </article>
            </MotionReveal>
          ))}
        </div>
      </section>

      <StickyProductShowcase product={kigho} areas={focusAreas} />

      <section className="border-y border-border bg-bg-elevated/50">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <MotionReveal>
            <blockquote className="max-w-3xl font-display text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
              <span className="text-accent">&ldquo;</span>
              Good products aren&apos;t loud. They&apos;re clear, calm, and built to
              be used every day.
              <span className="text-accent">&rdquo;</span>
            </blockquote>
            <p className="mt-6 max-w-xl text-text-muted">
              That&apos;s the bar we hold ourselves to — across every category we
              work in.
            </p>
          </MotionReveal>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <MotionReveal>
          <p className="section-label">Live now</p>
          <article className="glass-panel mt-6 flex flex-col gap-8 p-8 sm:p-10 md:flex-row md:items-center md:justify-between">
            <div className="max-w-xl">
              <p className="font-mono text-xs text-accent">{kigho.area}</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight">
                {kigho.name}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-text-muted">
                {kigho.summary}
              </p>
            </div>
            <a
              href={kigho.href}
              target="_blank"
              rel="noreferrer"
              className="btn-primary shrink-0"
              aria-label="Visit Kigho website"
            >
              Visit Kigho
              <IconArrow />
            </a>
          </article>
        </MotionReveal>
      </section>
    </>
  );
}
