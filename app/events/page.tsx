import type { Metadata } from "next";

import { EventsShowcase } from "@/components/sections/events-showcase";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Events",
  description: "Host weddings, corporate functions, and private celebrations at D'Calabash Hotel.",
};

export default function EventsPage() {
  return (
    <>
      <div className="container-shell section-gap pb-0">
        <SectionHeading
          eyebrow="Events"
          title="Elegant Event Services With Premium Execution"
          description="From intimate celebrations to grand receptions, we deliver polished event experiences with seamless coordination."
        />
      </div>
      <EventsShowcase showCta />
    </>
  );
}
