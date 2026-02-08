import Image from "next/image";
import Link from "next/link";

import { buttonStyles } from "@/components/ui/button";
import { heroContent } from "@/lib/content/site-data";

export function Hero() {
  return (
    <section className="relative overflow-hidden pb-16 pt-14 sm:pb-24 sm:pt-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,165,70,0.2),transparent_45%),radial-gradient(circle_at_85%_0%,rgba(217,165,70,0.14),transparent_35%)]" />
      <div className="container-shell relative grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:items-center">
        <div className="fade-up space-y-7">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[var(--color-gold-300)]">Monrovia, Liberia</p>
          <h1 className="font-display text-4xl leading-tight text-[var(--color-text-100)] sm:text-5xl lg:text-6xl">
            {heroContent.title}
          </h1>
          <p className="max-w-xl text-base leading-8 text-[var(--color-text-300)] sm:text-lg">{heroContent.subtitle}</p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href={heroContent.primaryCta.href} className={buttonStyles({ size: "lg" })}>
              {heroContent.primaryCta.label}
            </Link>
            <Link href={heroContent.secondaryCta.href} className={buttonStyles({ variant: "secondary", size: "lg" })}>
              {heroContent.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="fade-up relative min-h-[420px] overflow-hidden rounded-[2rem] border border-[var(--color-border-700)] bg-[var(--color-surface-900)]">
          <Image
            src={heroContent.image}
            alt={heroContent.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-black/10" />
          <div className="absolute bottom-6 left-6 rounded-2xl border border-[rgba(217,165,70,0.45)] bg-[rgba(10,10,11,0.75)] px-5 py-4 backdrop-blur">
            <p className="text-xs uppercase tracking-[0.17em] text-[var(--color-gold-300)]">Refined Hospitality</p>
            <p className="mt-1 text-sm text-[var(--color-text-200)]">Congo Town Back Road, Monrovia</p>
          </div>
        </div>
      </div>
    </section>
  );
}
