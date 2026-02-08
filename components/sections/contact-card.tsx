import { contactInfo, socialLinks } from "@/lib/content/site-data";
import { SectionHeading } from "@/components/ui/section-heading";

export function ContactCard() {
  return (
    <section className="container-shell section-gap">
      <SectionHeading
        eyebrow="Contact"
        title="Connect With D'Calabash Hotel"
        description="Reach our team for reservations, events, and dining inquiries."
      />
      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)] p-6 sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-300)]">Get In Touch</p>
          <div className="mt-4 space-y-3 text-sm text-[var(--color-text-200)]">
            <p>{contactInfo.address}</p>
            <p>
              Phone: <a href={`tel:${contactInfo.phone.replace(/\s+/g, "")}`} className="text-[var(--color-text-100)]">{contactInfo.phone}</a>
            </p>
            <p>
              Email: <a href={`mailto:${contactInfo.email}`} className="text-[var(--color-text-100)]">{contactInfo.email}</a>
            </p>
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-gold-300)]">Business Hours (Provisional)</p>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-300)]">
              {contactInfo.hours.map((entry) => (
                <li key={entry.day} className="flex items-center justify-between gap-4 border-b border-[rgba(255,255,255,0.07)] pb-2 last:border-none">
                  <span>{entry.day}</span>
                  <span>{entry.hours}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 flex gap-4 text-sm text-[var(--color-text-200)]">
            {socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="rounded-full border border-[var(--color-border-700)] px-4 py-2 hover:text-[var(--color-text-100)]">
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-3xl border border-[var(--color-border-700)] bg-[var(--color-surface-900)]">
          <iframe
            title="D'Calabash Hotel map"
            src={contactInfo.mapEmbedUrl}
            className="h-full min-h-[420px] w-full"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}
