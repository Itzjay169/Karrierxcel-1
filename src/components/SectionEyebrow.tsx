interface SectionEyebrowProps {
  label: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
}

export function SectionEyebrow({
  label,
  align = "center",
  tone = "light",
}: SectionEyebrowProps) {
  const toneClasses =
    tone === "dark"
      ? "border-white/20 bg-white/10 text-white"
      : "border-[var(--red-100)] bg-[var(--red-100)]/80 text-[var(--red-700)]";

  const starClass =
    tone === "dark" ? "text-[var(--gold)]" : "text-[var(--red-600)]";

  return (
    <div
      className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${toneClasses} ${
        align === "center" ? "mx-auto" : ""
      }`}
    >
      <span aria-hidden="true" className={starClass}>
        ✦
      </span>
      <span>{label}</span>
      <span aria-hidden="true" className={starClass}>
        ✦
      </span>
    </div>
  );
}
