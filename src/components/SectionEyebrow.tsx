interface SectionEyebrowProps {
  label: string;
  align?: "left" | "center" | "center-lg-left";
  tone?: "light" | "dark" | "green-pill";
}

export function SectionEyebrow({
  label,
  align = "center",
  tone = "light",
}: SectionEyebrowProps) {
  const alignMarginClass =
    align === "center"
      ? "mx-auto"
      : align === "center-lg-left"
        ? "mx-auto lg:mx-0"
        : "";

  if (tone === "green-pill") {
    return (
      <div
        className={`badge-shimmer mb-3 inline-flex items-center gap-1.5 rounded-full bg-green-badge px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-white shadow-sm sm:gap-2 sm:px-4 sm:text-xs ${alignMarginClass}`}
      >
        <span aria-hidden="true" className="text-[var(--gold)]">
          ✦
        </span>
        <span>{label}</span>
        <span aria-hidden="true" className="text-[var(--gold)]">
          ✦
        </span>
      </div>
    );
  }

  const toneClasses =
    tone === "dark"
      ? "border-white/20 bg-white/10 text-white"
      : "border-[var(--green-100)] bg-[var(--green-100)] text-[var(--green-700)]";

  const starClass =
    tone === "dark" ? "text-[var(--gold)]" : "text-[var(--red-600)]";

  return (
    <div
      className={`mb-3 inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-xs font-semibold uppercase tracking-wider ${toneClasses} ${alignMarginClass}`}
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
