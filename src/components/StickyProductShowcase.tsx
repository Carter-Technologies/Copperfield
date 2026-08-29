import { IconArrow } from "@/components/Icons";
import { MotionReveal } from "@/components/MotionReveal";

type Area = {
  slug: string;
  title: string;
  description: string;
};

type Product = {
  name: string;
  area: string;
  summary: string;
  href: string;
};

export function StickyProductShowcase({
  product,
  areas,
}: {
  product: Product;
  areas: readonly Area[];
}) {
  return (
    <section
      className="border-y border-border py-16 sm:py-24"
      aria-labelledby="sticky-product-heading"
    >
      <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <MotionReveal>
            <p className="section-label">Featured product</p>
            <article className="glass-panel mt-4 p-8">
              <p className="font-mono text-xs text-accent">{product.area}</p>
              <h2
                id="sticky-product-heading"
                className="mt-2 font-display text-3xl font-bold tracking-tight"
              >
                {product.name}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-text-muted">
                {product.summary}
              </p>
              <a
                href={product.href}
                target="_blank"
                rel="noreferrer"
                className="btn-primary mt-8"
                aria-label="Visit Kigho website"
              >
                Visit Kigho
                <IconArrow />
              </a>
            </article>
          </MotionReveal>
        </div>

        <div className="space-y-8">
          {areas.map((area, i) => (
            <MotionReveal key={area.slug} delay={i * 60}>
              <article className="border-b border-border pb-8 last:border-b-0 last:pb-0">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-text-dim">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="font-display text-xl font-semibold text-text">
                    {area.title}
                  </h3>
                </div>
                <p className="mt-3 pl-8 text-base leading-relaxed text-text-muted">
                  {area.description}
                </p>
                {area.slug === "careers" ? (
                  <a
                    href={product.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 pl-8 text-sm font-semibold text-accent hover:text-accent-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    Kigho — live now
                    <IconArrow />
                  </a>
                ) : (
                  <p className="mt-4 pl-8 font-mono text-xs text-text-dim">
                    In development
                  </p>
                )}
              </article>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
