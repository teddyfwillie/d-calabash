type StatBadgeProps = {
  value: string;
  label: string;
};

export function StatBadge({ value, label }: StatBadgeProps) {
  return (
    <div className="inline-flex items-center gap-3 rounded-full border border-[rgba(217,165,70,0.35)] bg-[rgba(217,165,70,0.12)] px-4 py-2">
      <span className="font-display text-xl text-[var(--color-gold-300)]">{value}</span>
      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-text-300)]">
        {label}
      </span>
    </div>
  );
}
