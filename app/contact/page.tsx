import type { Metadata } from "next";

import { ContactCard } from "@/components/sections/contact-card";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact D'Calabash Hotel in Congo Town Back Road, Monrovia, Liberia for reservations and inquiries.",
};

export default function ContactPage() {
  return <ContactCard />;
}
