"use client";

import { useState } from "react";
import Image from "next/image";
import { ScissorsIcon } from "./Icons";

interface SalonImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  sizes?: string;
  preload?: boolean;
  fetchPriority?: "high" | "low" | "auto";
  className?: string;
  fallbackLabel?: string;
}

/*
 * Reusable wrapper around Next.js Image that gracefully falls back to a
 * luxury black-and-gold branded card if an image ever fails to load.
 * Tracking failedSrc (instead of a boolean) automatically resets if src changes.
 */
export default function SalonImage({
  src,
  alt,
  fill = true,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  preload = false,
  fetchPriority,
  className = "object-cover",
  fallbackLabel = "Unicuts Salon",
}: SalonImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const hasError = failedSrc === src;

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-charcoal via-obsidian-soft to-obsidian px-6 text-center"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 text-gold">
          <ScissorsIcon className="h-5 w-5" />
        </div>
        <p className="font-serif text-lg tracking-wide text-cream">
          {fallbackLabel}
        </p>
        <span className="mt-1 text-[11px] uppercase tracking-[0.22em] text-gold/80">
          Image Preview
        </span>
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      sizes={sizes}
      preload={preload}
      fetchPriority={fetchPriority}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
