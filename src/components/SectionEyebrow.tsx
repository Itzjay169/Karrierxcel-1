interface SectionEyebrowProps {
  label: string;
  align?: "left" | "center";
}

export function SectionEyebrow({
  label,
  align = "center",
}: SectionEyebrowProps) {
  return (
    <div
      className={`mb-3 inline-flex items-center gap-2 rounded-full border border-[var(--red-100)] bg-[var(--bg-soft)] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--red-700)] ${
        align === "center" ? "mx-auto" : ""
      }`}
    >
      <span aria-hidden="true" className="text-[var(--brand-red)]">
        ✦
      </span>
      <span>{label}</span>
      <span aria-hidden="true" className="text-[var(--brand-red)]">
        ✦
      </span>
    </div>
  );
}
