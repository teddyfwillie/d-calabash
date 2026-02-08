import Link from "next/link";

import { ImageCard } from "@/components/ui/image-card";
import { SectionHeading } from "@/components/ui/section-heading";
import { buttonStyles } from "@/components/ui/button";
import { rooms } from "@/lib/content/site-data";

export function RoomGallery({ showCta = true }: { showCta?: boolean }) {
  return (
    <section className="container-shell section-gap">
      <SectionHeading
        eyebrow="Hotel & Lodging"
        title="Signature Rooms Crafted For Premium Comfort"
        description="Elegant accommodations with thoughtful amenities and personalized service for business and leisure travelers."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {rooms.map((room) => (
          <ImageCard
            key={room.slug}
            image={room.image}
            alt={room.name}
            title={room.name}
            description={room.description}
            meta={`${room.priceLabel} • ${room.occupancy}`}
          />
        ))}
      </div>
      {showCta ? (
        <div className="mt-8">
          <Link href="/reserve" className={buttonStyles()}>
            Book Your Room
          </Link>
        </div>
      ) : null}
    </section>
  );
}
