import React from "react";

interface BrandMarkProps {
  className?: string;
}

/** Custom geometric emblem inspired by Konkan gable roofs, palms, and Arabian Sea horizon. */
export function BrandMark({ className = "h-8 w-8" }: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2.5" y="2.5" width="35" height="35" stroke="currentColor" strokeWidth="1" opacity="0.7" />
      <path d="M9 24.5L20 11L31 24.5" stroke="currentColor" strokeWidth="1.25" />
      <path d="M14.5 24.5L20 17.5L25.5 24.5" stroke="#C6A46A" strokeWidth="1.1" />
      <path d="M7.5 28.5C12.5 26 17 26 20 28.5C23 31 27.5 31 32.5 28.5" stroke="#C6A46A" strokeWidth="1.15" />
      <line x1="8" y1="32.5" x2="32" y2="32.5" stroke="currentColor" strokeWidth="0.9" opacity="0.5" />
    </svg>
  );
}
