import Image from "next/image";

type ImageCardProps = {
  image: string;
  alt: string;
  title: string;
  description: string;
  meta?: string;
};

export function ImageCard({ image, alt, title, description, meta }: ImageCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] shadow-[0_20px_40px_rgba(0,0,0,0.3)] transition-transform duration-300 hover:-translate-y-1">
      <div className="relative h-56 overflow-hidden">
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/10 to-transparent" />
      </div>
      <div className="space-y-3 p-6">
        <h3 className="font-display text-2xl text-[var(--color-text-100)]">{title}</h3>
        <p className="text-sm leading-6 text-[var(--color-text-300)]">{description}</p>
        {meta ? <p className="text-xs uppercase tracking-[0.16em] text-[var(--color-gold-300)]">{meta}</p> : null}
      </div>
    </article>
  );
}
