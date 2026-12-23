import React from "react";

interface BrandMarkProps {
  className?: string;
}

/** Official Aaple Guhagar emblem (Konkan coastal roof, rising sun, palms & waves). */
export function BrandMark({ className = "h-8 w-auto" }: BrandMarkProps) {
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src="/images/logo-emblem.png"
      alt=""
      width={641}
      height={282}
      className={`object-contain ${className}`}
      aria-hidden="true"
    />
  );
}
