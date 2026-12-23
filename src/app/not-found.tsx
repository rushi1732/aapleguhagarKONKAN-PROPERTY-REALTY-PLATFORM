import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center text-charcoal">
      <p className="text-[11px] font-medium tracking-[0.26em] text-gold-dark uppercase">
        404 · Page Not Found
      </p>
      <h1 className="mt-4 font-display text-4xl text-forest sm:text-5xl">
        This coastal path does not exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
        The property or page you are looking for may have been moved, unpublished, or
        marked sold.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 bg-forest px-6 py-3 text-xs font-medium tracking-[0.16em] text-ivory uppercase hover:bg-forest-soft transition-colors"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
