import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { ImageCard } from "@/components/ui/image-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { diningExperiences } from "@/lib/content/site-data";

export function DiningShowcase({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="container-shell section-gap">
      <SectionHeading
        eyebrow="Dining"
        title="A Restaurant And Bar Experience With Character"
        description="From flavorful cuisine to a polished evening bar setting, dining at D'Calabash is designed to delight."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {diningExperiences.map((item) => (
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
          <Link href="/reserve" className={buttonStyles({ variant: "secondary" })}>
            Reserve A Table
          </Link>
        </div>
      ) : null}
    </section>
  );
}
