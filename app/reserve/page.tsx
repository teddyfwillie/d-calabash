import type { Metadata } from "next";

import { ReservationForm } from "@/components/forms/reservation-form";
import { SectionHeading } from "@/components/ui/section-heading";
import { contactInfo } from "@/lib/content/site-data";

export const metadata: Metadata = {
  title: "Reserve",
  description: "Submit an online reservation request for lodging, dining, or events at D'Calabash Hotel.",
};

export default function ReservePage() {
  return (
    <div className="container-shell section-gap">
      <SectionHeading
        eyebrow="Online Reservation"
        title="Book Your D&apos;Calabash Experience"
        description="Submit your request and our team will confirm availability for rooms, dining, or event hosting."
      />
      <div className="mt-10 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <ReservationForm />

        <aside className="space-y-4 rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.17em] text-[var(--color-gold-300)]">Reservation Support</p>
          <p className="text-sm leading-7 text-[var(--color-text-300)]">
            Need immediate assistance? Contact our team directly and we will guide you through available options.
          </p>
          <p className="text-sm text-[var(--color-text-200)]">
            Phone: <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="text-[var(--color-text-100)]">{contactInfo.phone}</a>
          </p>
          <p className="text-sm text-[var(--color-text-200)]">
            Email: <a href={`mailto:${contactInfo.email}`} className="text-[var(--color-text-100)]">{contactInfo.email}</a>
          </p>
          <p className="rounded-xl border border-[rgba(217,165,70,0.24)] bg-[rgba(217,165,70,0.12)] p-4 text-xs leading-6 text-[var(--color-text-200)]">
            After you submit the form, your email app will open with your request details addressed to D&apos;Calabash Hotel.
          </p>
        </aside>
      </div>
    </div>
  );
}
