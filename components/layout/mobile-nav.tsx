"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navItems } from "@/lib/content/site-data";
import { cn } from "@/lib/utils/cn";
import { buttonStyles } from "@/components/ui/button";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((state) => !state)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--color-border-700)] bg-[var(--color-surface-900)] text-[var(--color-text-100)]"
      >
        <span className="sr-only">Toggle menu</span>
        <span className="text-xl">{open ? "×" : "☰"}</span>
      </button>

      {open ? (
        <div
          id="mobile-menu"
          className="absolute inset-x-4 top-20 z-50 rounded-2xl border border-[var(--color-border-700)] bg-[var(--color-bg-900)] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
        >
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium",
                  pathname === item.href
                    ? "bg-[rgba(217,165,70,0.14)] text-[var(--color-gold-300)]"
                    : "text-[var(--color-text-200)] hover:bg-[rgba(255,255,255,0.06)]",
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/reserve" onClick={() => setOpen(false)} className={buttonStyles({ className: "mt-3" })}>
              Reserve Now
            </Link>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
