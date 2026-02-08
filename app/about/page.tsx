import type { Metadata } from "next";
import Image from "next/image";

import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "About",
  description: "Learn about D'Calabash Hotel's commitment to comfort, quality, and unforgettable moments.",
};

export default function AboutPage() {
  return (
    <div className="container-shell section-gap">
      <SectionHeading
        eyebrow="About D&apos;Calabash"
        title="Warm Liberian Hospitality, Delivered With Refinement"
        description="We are a Liberian-owned hospitality brand committed to comfort, quality, and unforgettable moments for every guest."
      />

      <div className="mt-10 grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-center">
        <div className="space-y-5 rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-7 sm:p-8">
          <p className="text-sm leading-7 text-[var(--color-text-300)]">
            At D&apos;Calabash Hotel, hospitality is personal. From lodging and dining to events, our team combines attentive service,
            elegant spaces, and thoughtful details to create premium experiences in Monrovia.
          </p>
          <p className="text-sm leading-7 text-[var(--color-text-300)]">
            We stand for warmth, excellence, and consistency. Every room prepared, table set, and event hosted reflects our
            dedication to genuine care and elevated quality.
          </p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {[
              "Guest-first service culture",
              "Elegant and clean spaces",
              "Premium dining experiences",
              "Reliable event coordination",
            ].map((item) => (
              <li key={item} className="rounded-xl border border-[rgba(255,255,255,0.08)] px-4 py-3 text-sm text-[var(--color-text-200)]">
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-[var(--color-border-700)]">
          <Image
            src="/Images/about.PNG"
            alt="Hotel hospitality team in elegant lobby"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" />
        </div>
      </div>
    </div>
  );
}
