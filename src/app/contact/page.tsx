import type { Metadata } from "next";
import { MotionReveal } from "@/components/MotionReveal";
import { PageIntro } from "@/components/PageIntro";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Copperfield.",
};

const EMAIL = "info@copperfield.com";

export default function ContactPage() {
  return (
    <>
      <PageIntro
        label="Contact"
        title="Get in touch"
        description="Questions, feedback, or partnership ideas — we'd love to hear from you."
      />

      <section className="mx-auto w-full max-w-6xl px-4 pb-24 sm:px-6">
        <MotionReveal>
          <div className="glass-panel max-w-xl p-8 sm:p-10">
            <p className="section-label">Email</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-4 inline-block font-display text-2xl font-semibold tracking-tight text-text transition hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-3xl"
            >
              {EMAIL}
            </a>
            <p className="mt-6 text-base leading-relaxed text-text-muted">
              We read every message and aim to reply within a few business days.
            </p>
          </div>
        </MotionReveal>
      </section>
    </>
  );
}
