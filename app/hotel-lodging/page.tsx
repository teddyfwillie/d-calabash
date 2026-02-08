import type { Metadata } from "next";

import { RoomGallery } from "@/components/sections/room-gallery";
import { SectionHeading } from "@/components/ui/section-heading";
import { amenities } from "@/lib/content/site-data";

export const metadata: Metadata = {
  title: "Hotel & Lodging",
  description: "Explore premium rooms, amenities, and online booking at D'Calabash Hotel.",
};

export default function HotelLodgingPage() {
  return (
    <>
      <div className="container-shell section-gap pb-0">
        <SectionHeading
          eyebrow="Hotel & Lodging"
          title="Elegant Rooms Designed For Deep Comfort"
          description="Choose from curated room categories with premium amenities and attentive guest support."
        />
      </div>

      <RoomGallery showCta />

      <section className="container-shell section-gap pt-0">
        <SectionHeading eyebrow="Amenities" title="Everything You Need For A Seamless Stay" />
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {amenities.map((item) => (
            <article key={item.title} className="rounded-2xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-5">
              <h3 className="font-semibold text-[var(--color-text-100)]">{item.title}</h3>
              <p className="mt-2 text-sm text-[var(--color-text-300)]">{item.detail}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
