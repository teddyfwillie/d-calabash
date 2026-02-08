import type { Metadata } from "next";

import { TestimonialGrid } from "@/components/sections/testimonial-grid";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Reviews",
  description: "See what guests are saying about D'Calabash Hotel's hospitality and service quality.",
};

export default function ReviewsPage() {
  return (
    <>
      <div className="container-shell section-gap pb-0">
        <SectionHeading
          eyebrow="Testimonials"
          title="Guests Recommend The D'Calabash Experience"
          description="Our current recommendation score stands at 86% from 6 reviews, reflecting a strong commitment to service excellence."
        />
      </div>
      <TestimonialGrid />
    </>
  );
}
