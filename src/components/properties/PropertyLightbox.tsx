"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";

interface PropertyGalleryProps {
  images: string[];
  title: string;
}

export function PropertyGallery({ images, title }: PropertyGalleryProps) {
  const safeImages = images.length > 0 ? images : ["/images/hero-guhagar-coast.jpg"];
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openLightbox = (idx: number) => {
    setActiveIndex(idx);
    setLightboxOpen(true);
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (lightboxOpen && !dialog.open) dialog.showModal();
    if (!lightboxOpen && dialog.open) dialog.close();
  }, [lightboxOpen]);

  useEffect(() => {
    if (!lightboxOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % safeImages.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxOpen, safeImages.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const handleClose = () => {
      dialog.returnValue = "";
      setLightboxOpen(false);
    };
    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, []);

  return (
    <div>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <button
          type="button"
          onClick={() => openLightbox(activeIndex)}
          className="group relative aspect-[16/10] w-full overflow-hidden bg-parchment text-left md:col-span-8 lg:aspect-[16/10]"
          aria-label="Open full-screen photo lightbox"
        >
          <Image
            src={safeImages[activeIndex]}
            alt={`${title} — image ${activeIndex + 1}`}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 66vw"
            className="editorial-image object-cover"
          />
          <span className="absolute right-4 bottom-4 inline-flex items-center gap-2 bg-forest-deep/85 px-3.5 py-2 text-[11px] tracking-[0.14em] text-ivory uppercase backdrop-blur-sm transition-colors group-hover:bg-gold group-hover:text-forest">
            <Expand className="h-3.5 w-3.5" aria-hidden="true" />
            <span>View Gallery ({safeImages.length})</span>
          </span>
        </button>

        <div className="grid grid-cols-3 gap-3 md:col-span-4 md:grid-cols-1">
          {safeImages.slice(0, 3).map((src, idx) => (
            <button
              key={`${src}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`relative aspect-[4/3] w-full overflow-hidden bg-parchment border-2 transition-colors md:aspect-auto md:h-full ${
                idx === activeIndex ? "border-gold" : "border-transparent opacity-80 hover:opacity-100"
              }`}
              aria-label={`Select photo ${idx + 1}`}
            >
              <Image
                src={src}
                alt={`${title} thumbnail ${idx + 1}`}
                fill
                sizes="(max-width: 768px) 33vw, 25vw"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {safeImages.length > 3 && (
        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {safeImages.map((src, idx) => (
            <button
              key={`strip-${src}-${idx}`}
              type="button"
              onClick={() => openLightbox(idx)}
              className={`relative h-16 w-24 shrink-0 overflow-hidden border ${
                idx === activeIndex ? "border-gold" : "border-rule opacity-75 hover:opacity-100"
              }`}
              aria-label={`Open photo ${idx + 1} in lightbox`}
            >
              <Image src={src} alt="" fill sizes="96px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <dialog
        ref={dialogRef}
        aria-label={`${title} photo gallery lightbox`}
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto h-[90vh] w-[min(96vw,1280px)] border border-ivory/20 bg-forest-deep p-0 text-ivory"
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-3">
            <span className="text-xs tracking-[0.18em] uppercase text-gold tabular-nums">
              {activeIndex + 1} / {safeImages.length}
            </span>
            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Close lightbox"
              className="inline-flex h-10 w-10 items-center justify-center text-ivory/80 hover:bg-white/10 hover:text-ivory"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="relative flex-1 bg-black/40">
            <Image
              src={safeImages[activeIndex]}
              alt={`${title} — full view ${activeIndex + 1}`}
              fill
              sizes="96vw"
              className="object-contain p-3 sm:p-6"
            />
            {safeImages.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex((prev) => (prev - 1 + safeImages.length) % safeImages.length)
                  }
                  aria-label="Previous photo"
                  className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-forest-deep/85 text-ivory border border-ivory/20 hover:bg-gold hover:text-forest"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => setActiveIndex((prev) => (prev + 1) % safeImages.length)}
                  aria-label="Next photo"
                  className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center bg-forest-deep/85 text-ivory border border-ivory/20 hover:bg-gold hover:text-forest"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
