"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("[KarrierXcel] Unhandled error:", error.message);
  }, [error]);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <h1 className="text-4xl font-extrabold text-[var(--ink)]">
        Something went wrong
      </h1>
      <p className="mt-3 text-base text-[var(--text)]">
        An unexpected error occurred. Please try again or contact us at{" "}
        <a
          href="mailto:info.karrierxcel@gmail.com"
          className="font-semibold text-[var(--red-600)] underline"
        >
          info.karrierxcel@gmail.com
        </a>
        .
      </p>
      <div className="mt-6 flex gap-3">
        <button
          onClick={reset}
          className="inline-flex cursor-pointer items-center rounded-full bg-[var(--red-600)] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--red-700)]"
        >
          Try Again
        </button>
        <Link
          href="/"
          className="inline-flex items-center rounded-full border border-[var(--border)] px-6 py-3 text-sm font-semibold text-[var(--ink)] transition hover:bg-[var(--bg-soft)]"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
