import { SectionHeading } from "@/components/ui/section-heading";
import { amenities } from "@/lib/content/site-data";

export function FeatureGrid() {
  return (
    <section className="container-shell section-gap">
      <SectionHeading
        eyebrow="Why D'Calabash"
        title="Comfort, Quality, And Warm Excellence"
        description="Every stay is curated to deliver seamless service, elegant spaces, and unforgettable moments for our guests."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {amenities.map((item) => (
          <article
            key={item.title}
            className="rounded-2xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-6 transition-colors hover:border-[rgba(217,165,70,0.35)]"
          >
            <h3 className="font-display text-2xl text-[var(--color-text-100)]">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-[var(--color-text-300)]">{item.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
