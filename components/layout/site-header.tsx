"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { buttonStyles } from "@/components/ui/button";
import { navItems } from "@/lib/content/site-data";
import { cn } from "@/lib/utils/cn";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(217,165,70,0.16)] bg-[rgba(10,10,11,0.78)] backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-6">
        <Link href="/" className="font-display text-2xl tracking-wide text-[var(--color-gold-300)]">
          D&apos;Calabash
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors",
                pathname === item.href
                  ? "text-[var(--color-gold-300)]"
                  : "text-[var(--color-text-300)] hover:text-[var(--color-text-100)]",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link href="/reserve" className={buttonStyles({ size: "sm" })}>
            Reserve Now
          </Link>
        </div>

        <MobileNav />
      </div>
    </header>
  );
}
