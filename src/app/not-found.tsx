import Link from "next/link";
import Image from "next/image";
import { SITE_CONFIG } from "@/data/content";

export default function NotFound() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <Image
        src={SITE_CONFIG.logo.src}
        alt={SITE_CONFIG.brandName}
        width={SITE_CONFIG.logo.width}
        height={SITE_CONFIG.logo.height}
        className="mb-6 h-16 w-auto opacity-60"
      />
      <h1 className="text-5xl font-extrabold text-[var(--ink)]">404</h1>
      <p className="mt-3 text-lg text-[var(--text)]">
        Oops — this page doesn&apos;t exist.
      </p>
      <p className="mt-1 text-sm text-[var(--text)]">
        The URL may be incorrect, or the page may have been moved.
      </p>
      <Link
        href="/"
        className="btn-press btn-shimmer mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--red-600)] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--red-700)] hover:shadow-md"
      >
        Back to Home
      </Link>
    </div>
  );
}
