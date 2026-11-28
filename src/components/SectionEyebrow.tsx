interface SectionEyebrowProps {
  label: string;
  align?: "left" | "center";
  tone?: "light" | "dark" | "green-pill";
}

export function SectionEyebrow({
  label,
  align = "center",
  tone = "light",
}: SectionEyebrowProps) {
  if (tone === "green-pill") {
    return (
      <div
        className={`badge-shimmer mb-3 inline-flex items-center gap-2 rounded-full bg-green-badge px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white shadow-sm ${
          align === "center" ? "mx-auto" : ""
        }`}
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
