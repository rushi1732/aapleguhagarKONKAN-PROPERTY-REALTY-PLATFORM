"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const AERIAL_FRAMES = [
  {
    src: "/images/hero-guhagar-coast.jpg",
    title: "Guhagar Shoreline & Headland",
    coords: "17°29′04″N · 73°11′30″E",
    note: "Six-kilometre palm-lined beach bordered by elevated laterite plateaus.",
  },
  {
    src: "/images/loc-velneshwar.jpg",
    title: "Velneshwar Crescent Bay",
    coords: "17°22′48″N · 73°10′55″E",
    note: "Curved sheltered cove prized for serene villa settlements and hillside views.",
  },
  {
    src: "/images/cat-sea-view.jpg",
    title: "Hedavi Cliffside Plateau",
    coords: "17°20′15″N · 73°12′18″E",
    note: "High-vantage coastal topography descending toward tranquil basalt coves.",
  },
  {
    src: "/images/loc-anjanvel.jpg",
    title: "Anjanvel Lighthouse Bluff",
    coords: "17°34′40″N · 73°09′20″E",
    note: "Historic estuary headland overlooking Dabhol creek and the Arabian Sea.",
  },
  {
    src: "/images/loc-dapoli.jpg",
    title: "Dapoli Orchard Belt",
    coords: "17°45′22″N · 73°11′15″E",
    note: "Rolling laterite slopes carpeted with Alphonso mango and cashew groves.",
  },
];

export function DroneShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const floatRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          if (floatRef.current) {
            gsap.to(floatRef.current, {
              y: -26,
              ease: "none",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.7,
              },
            });
          }
        }
      );
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (activeIdx !== null && !dialog.open) dialog.showModal();
    if (activeIdx === null && dialog.open) dialog.close();
  }, [activeIdx]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => {
      dialog.returnValue = "";
      setActiveIdx(null);
    };
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        setActiveIdx((prev) => ((prev ?? 0) + 1) % AERIAL_FRAMES.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIdx((prev) => ((prev ?? 0) - 1 + AERIAL_FRAMES.length) % AERIAL_FRAMES.length);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx]);

  return (
    <section ref={sectionRef} className="border-t border-rule bg-ivory">
      <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-12 lg:py-22">
        <div className="grid grid-cols-1 items-end gap-6 border-b border-rule pb-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="flex items-center gap-3 text-[11px] font-medium tracking-[0.24em] text-gold-dark uppercase">
              <span className="h-px w-8 bg-gold-dark" aria-hidden="true" />
              <span>Aerial Perspective</span>
            </p>
            <h2 className="mt-3 font-display text-3xl leading-[1.1] text-forest sm:text-5xl">
              Konkan From{" "}
              <span className="text-gold-dark">Above</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-muted lg:col-span-5 lg:text-right">
            Every coastal ridge reveals its true slope, approach lane, canopy
            density, and horizon line from altitude. Select any aerial plate to view
            full screen.
          </p>
        </div>

        {/* Layered asymmetric 3-frame aerial showcase */}
        <div className="mt-10 grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Primary wide plate */}
          <button
            type="button"
            onClick={() => setActiveIdx(0)}
            className="group relative aspect-[16/10] w-full overflow-hidden bg-parchment text-left lg:col-span-7"
            aria-label="Inspect Guhagar Shoreline aerial photo"
          >
            <Image
              src={AERIAL_FRAMES[0].src}
              alt={AERIAL_FRAMES[0].title}
              fill
              sizes="(max-width: 1024px) 100vw, 58vw"
              className="editorial-image object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6 text-ivory">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  {AERIAL_FRAMES[0].coords}
                </p>
                <p className="mt-1 font-display text-2xl">{AERIAL_FRAMES[0].title}</p>
                <p className="mt-1 text-xs text-ivory/78">{AERIAL_FRAMES[0].note}</p>
              </div>
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-ivory/40 bg-forest-deep/50 group-hover:border-gold group-hover:bg-gold group-hover:text-forest transition-colors">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
          </button>

          {/* Right stacked & offset vertical plates */}
          <div ref={floatRef} className="grid grid-cols-2 gap-5 lg:col-span-5 lg:pt-8">
            <button
              type="button"
              onClick={() => setActiveIdx(1)}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-parchment text-left"
              aria-label="Inspect Velneshwar Crescent Bay aerial photo"
            >
              <Image
                src={AERIAL_FRAMES[1].src}
                alt={AERIAL_FRAMES[1].title}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="editorial-image object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                <p className="font-mono text-[9px] tracking-[0.16em] text-gold uppercase">
                  Velneshwar
                </p>
                <p className="mt-0.5 font-display text-base leading-snug">
                  Crescent Bay
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setActiveIdx(3)}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-parchment text-left mt-6"
              aria-label="Inspect Anjanvel Lighthouse Bluff aerial photo"
            >
              <Image
                src={AERIAL_FRAMES[3].src}
                alt={AERIAL_FRAMES[3].title}
                fill
                sizes="(max-width: 1024px) 50vw, 22vw"
                className="editorial-image object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-deep/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4 text-ivory">
                <p className="font-mono text-[9px] tracking-[0.16em] text-gold uppercase">
                  Anjanvel
                </p>
                <p className="mt-0.5 font-display text-base leading-snug">
                  Lighthouse Bluff
                </p>
              </div>
            </button>
          </div>
        </div>

        {/* Lower horizontal index strip linking remaining drone frames */}
        <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[2, 4].map((idx) => {
            const frame = AERIAL_FRAMES[idx];
            return (
              <button
                key={frame.title}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className="group flex items-center gap-4 border border-rule bg-parchment/45 p-3 text-left transition-colors hover:border-gold hover:bg-parchment"
              >
                <div className="relative h-20 w-28 shrink-0 overflow-hidden bg-parchment">
                  <Image
                    src={frame.src}
                    alt={frame.title}
                    fill
                    sizes="112px"
                    className="editorial-image object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[10px] tracking-[0.16em] text-gold-dark uppercase">
                    {frame.coords}
                  </p>
                  <p className="mt-1 font-display text-lg text-forest group-hover:text-gold-dark transition-colors">
                    {frame.title}
                  </p>
                  <p className="mt-0.5 truncate text-xs text-muted">{frame.note}</p>
                </div>
                <Expand className="mr-2 h-4 w-4 shrink-0 text-gold-dark" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> full-screen aerial lightbox */}
      <dialog
        ref={dialogRef}
        aria-label="Konkan aerial photography viewer"
        {...({ closedby: "any" } as Record<string, string>)}
        className="m-auto h-[88vh] w-[min(96vw,1280px)] border border-ivory/20 bg-forest-deep p-0 text-ivory"
      >
        {activeIdx !== null && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-ivory/15 px-5 py-3">
              <div>
                <p className="font-mono text-[10px] tracking-[0.2em] text-gold uppercase">
                  {AERIAL_FRAMES[activeIdx].coords} · {activeIdx + 1} / {AERIAL_FRAMES.length}
                </p>
                <p className="font-display text-lg text-ivory">
                  {AERIAL_FRAMES[activeIdx].title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close aerial viewer"
                className="inline-flex h-10 w-10 items-center justify-center text-ivory/80 hover:bg-white/10 hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1 bg-black/40">
              <Image
                src={AERIAL_FRAMES[activeIdx].src}
                alt={AERIAL_FRAMES[activeIdx].title}
                fill
                sizes="96vw"
                className="object-contain p-4"
              />
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((activeIdx - 1 + AERIAL_FRAMES.length) % AERIAL_FRAMES.length)
                }
                aria-label="Previous aerial photo"
                className="absolute top-1/2 left-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/85 text-ivory hover:bg-gold hover:text-forest"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((activeIdx + 1) % AERIAL_FRAMES.length)}
                aria-label="Next aerial photo"
                className="absolute top-1/2 right-3 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center border border-ivory/25 bg-forest-deep/85 text-ivory hover:bg-gold hover:text-forest"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
