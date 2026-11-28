"use client";

import { useState } from "react";
import Image from "next/image";

interface LeaderAvatarProps {
  name: string;
  initials: string;
  image?: string;
}

/**
 * Circular portrait with crimson-gold-emerald gradient ring and graceful initials fallback
 * until client-supplied founder photos are placed in public/images/.
 */
export function LeaderAvatar({ name, initials, image }: LeaderAvatarProps) {
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image && !failed);

  return (
    <span className="mx-auto mb-5 inline-flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-[var(--red-600)] via-[var(--gold)] to-[var(--green-700)] p-[3px] shadow-md">
      <span className="relative inline-flex h-full w-full items-center justify-center overflow-hidden rounded-full bg-white text-2xl font-extrabold text-[var(--green-700)]">
        {showImage && image ? (
          <Image
            src={image}
            alt={name}
            width={160}
            height={160}
            loading="lazy"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <span aria-hidden="true">{initials}</span>
        )}
      </span>
    </span>
  );
}
