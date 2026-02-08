import type { Metadata } from "next";

import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://dcalabashhotel.com"),
  title: {
    default: "D'Calabash Hotel | Premium Hospitality In Monrovia",
    template: "D'Calabash Hotel | %s",
  },
  description:
    "Discover refined lodging, dining, and event services at D'Calabash Hotel in Congo Town Back Road, Monrovia, Liberia.",
  openGraph: {
    title: "D'Calabash Hotel",
    description:
      "Refined hospitality, elegant dining, and premium event experiences in Monrovia.",
    images: [
      {
        url: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=1400",
        width: 1400,
        height: 933,
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        suppressHydrationWarning
        className="bg-[var(--color-bg-950)] font-sans text-[var(--color-text-100)] antialiased"
      >
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
