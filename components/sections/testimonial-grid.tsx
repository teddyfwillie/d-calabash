import Image from "next/image";

import { recommendation, testimonials } from "@/lib/content/site-data";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatBadge } from "@/components/ui/stat-badge";

export function TestimonialGrid() {
  return (
    <section className="container-shell section-gap">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading
          eyebrow="Guest Reviews"
          title="Trusted By Guests Who Value Premium Service"
          description="A growing community of travelers and diners recommend D'Calabash for comfort, quality, and warm hospitality."
        />
        <StatBadge value={recommendation.rate} label={`recommended from ${recommendation.count}`} />
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {testimonials.map((item) => (
          <article
            key={item.name}
            className="rounded-2xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-6"
          >
            <p className="text-sm leading-7 text-[var(--color-text-200)]">“{item.quote}”</p>
            <div className="mt-6 flex items-center gap-3">
              <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[var(--color-border-700)]">
                <Image
                  src={item.avatar}
                  alt={item.name}
                  fill
                  sizes="48px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-semibold text-[var(--color-text-100)]">{item.name}</p>
                <p className="text-xs uppercase tracking-[0.12em] text-[var(--color-text-400)]">{item.role}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
