import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { ImageCard } from "@/components/ui/image-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { eventServices } from "@/lib/content/site-data";

export function EventsShowcase({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="container-shell section-gap">
      <SectionHeading
        eyebrow="Events"
        title="Elegant Event Services For Every Occasion"
        description="We host moments that matter with refined spaces, attentive coordination, and exceptional hospitality."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-3">
        {eventServices.map((item) => (
          <ImageCard
            key={item.title}
            image={item.image}
            alt={item.imageAlt}
            title={item.title}
            description={item.description}
          />
        ))}
      </div>
      {showCta ? (
        <div className="mt-8">
          <Link href="/reserve" className={buttonStyles()}>
            Plan Your Event
          </Link>
        </div>
      ) : null}
    </section>
  );
}
