import Link from "next/link";

import { contactInfo, navItems, socialLinks } from "@/lib/content/site-data";

const year = new Date().getFullYear();

export function SiteFooter() {
  return (
    <footer className="border-t border-[rgba(217,165,70,0.16)] bg-[var(--color-bg-950)]">
      <div className="container-shell grid gap-12 py-14 md:grid-cols-[1.3fr_1fr_1fr]">
        <div>
          <p className="font-display text-3xl text-[var(--color-gold-300)]">D&apos;Calabash Hotel</p>
          <p className="mt-4 max-w-sm text-sm leading-7 text-[var(--color-text-300)]">
            Liberian-owned hospitality rooted in comfort, quality, and unforgettable moments delivered with warmth and excellence.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-gold-300)]">Explore</p>
          <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-300)]">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-[var(--color-text-100)]">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-gold-300)]">Contact</p>
          <ul className="mt-4 space-y-3 text-sm text-[var(--color-text-300)]">
            <li>{contactInfo.address}</li>
            <li>
              <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="transition-colors hover:text-[var(--color-text-100)]">
                {contactInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${contactInfo.email}`} className="transition-colors hover:text-[var(--color-text-100)]">
                {contactInfo.email}
              </a>
            </li>
            <li className="flex gap-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-[var(--color-text-100)]"
                >
                  {social.label}
                </a>
              ))}
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[rgba(255,255,255,0.06)] py-6 text-center text-xs text-[var(--color-text-400)]">
        © {year} D&apos;Calabash Hotel. All rights reserved.
      </div>
    </footer>
  );
}
