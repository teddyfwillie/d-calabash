import type { Metadata } from "next";
import { readdir } from "node:fs/promises";
import path from "node:path";
import Image from "next/image";

import { DiningShowcase } from "@/components/sections/dining-showcase";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "Dining",
  description: "Discover D'Calabash's restaurant and bar experiences in Monrovia.",
};

const MENU_IMAGE_DIRECTORY = path.join(process.cwd(), "public", "Images", "menu");
const SUPPORTED_IMAGE_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp", ".avif"]);

async function getMenuImagePaths() {
  try {
    const files = await readdir(MENU_IMAGE_DIRECTORY);
    return files
      .filter((file) => SUPPORTED_IMAGE_EXTENSIONS.has(path.extname(file).toLowerCase()))
      .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }))
      .map((file) => `/Images/menu/${file}`);
  } catch {
    return [];
  }
}

export default async function DiningPage() {
  const menuImages = await getMenuImagePaths();

  return (
    <>
      <div className="container-shell section-gap pb-0">
        <SectionHeading
          eyebrow="Dining"
          title="Restaurant And Bar Experiences Worth Returning For"
          description="Enjoy elevated cuisine, signature drinks, and sophisticated ambiance designed around memorable moments."
        />
      </div>
      <DiningShowcase showCta />
      <section className="container-shell section-gap pt-0">
        <SectionHeading
          eyebrow="Menu"
          title="Browse Our Signature Menu"
          description="A preview of featured food options from our dining menu."
        />
        {menuImages.length > 0 ? (
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {menuImages.map((imagePath, index) => (
              <article
                key={imagePath}
                className="group overflow-hidden rounded-2xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] shadow-[0_14px_30px_rgba(0,0,0,0.28)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={imagePath}
                    alt={`D'Calabash menu item ${index + 1}`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="mt-6 text-sm text-[var(--color-text-300)]">
            Menu images are not available right now.
          </p>
        )}
      </section>
    </>
  );
}
