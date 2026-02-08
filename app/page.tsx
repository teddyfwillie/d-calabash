import Link from "next/link";

import { ContactCard } from "@/components/sections/contact-card";
import { DiningShowcase } from "@/components/sections/dining-showcase";
import { EventsShowcase } from "@/components/sections/events-showcase";
import { FeatureGrid } from "@/components/sections/feature-grid";
import { Hero } from "@/components/sections/hero";
import { RoomGallery } from "@/components/sections/room-gallery";
import { TestimonialGrid } from "@/components/sections/testimonial-grid";
import { buttonStyles } from "@/components/ui/button";

export default function Home() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <RoomGallery />
      <DiningShowcase />
      <EventsShowcase />
      <TestimonialGrid />

      <section className="container-shell section-gap">
        <div className="rounded-3xl border border-[rgba(217,165,70,0.3)] bg-[linear-gradient(120deg,rgba(217,165,70,0.16),rgba(15,15,16,0.9))] p-8 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-gold-300)]">Online Reservation</p>
          <h2 className="mt-3 font-display text-3xl text-[var(--color-text-100)] sm:text-4xl">
            Reserve Your Stay, Dining, Or Event Experience
          </h2>
          <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--color-text-300)]">
            Our team is ready to help you plan a seamless hospitality experience with elegant service and warm Liberian excellence.
          </p>
          <div className="mt-7">
            <Link href="/reserve" className={buttonStyles({ size: "lg" })}>
              Start Reservation
            </Link>
          </div>
        </div>
      </section>

      <ContactCard />
    </>
  );
}
