"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { BrandMark } from "@/components/brand/BrandMark";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Buy Property", href: "/properties" },
  { label: "Sell Property", href: "/sell-property" },
  { label: "Our Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

interface SiteHeaderProps {
  brandName: string;
  transparentOverHero?: boolean;
}

export function SiteHeader({ brandName, transparentOverHero = false }: SiteHeaderProps) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const allowTransparent = transparentOverHero || isHome;
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const solid = !allowTransparent || scrolled || menuOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
          solid
            ? "bg-forest/95 border-b border-ivory/12 backdrop-blur-md"
            : "bg-gradient-to-b from-forest-deep/75 via-forest-deep/30 to-transparent border-b border-transparent"
        }`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-3 text-ivory focus-visible:outline-gold"
            aria-label={`${brandName} Home`}
          >
            <BrandMark className="h-9 w-auto shrink-0 transition-transform duration-300 group-hover:scale-105 sm:h-10" />
            <div className="flex flex-col leading-none">
              <span className="font-display text-base tracking-[0.18em] uppercase sm:text-[17px]">
                {brandName}
              </span>
              <span className="mt-1 text-[10px] tracking-[0.24em] text-gold/90 uppercase">
                Konkan Realty
              </span>
            </div>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-7 xl:gap-8 lg:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative whitespace-nowrap text-[12px] font-medium tracking-[0.12em] uppercase transition-colors ${
                    active ? "text-gold" : "text-ivory/85 hover:text-ivory"
                  }`}
                >
                  {item.label}
                  {active && (
                    <span className="absolute -bottom-1.5 left-0 h-px w-full bg-gold" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-3">
            <Link
              href="/properties"
              className="hidden items-center gap-2 whitespace-nowrap border border-gold/70 bg-forest-deep/35 px-4 py-2.5 text-[11px] font-medium tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-gold hover:text-forest lg:inline-flex"
            >
              <span>Explore Properties</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-11 w-11 items-center justify-center border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto bg-forest-deep px-6 py-8 text-ivory lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col">
              {NAV_ITEMS.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center justify-between border-b border-ivory/12 py-4 font-display text-2xl transition-colors ${
                      active ? "text-gold" : "text-ivory hover:text-gold"
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-4 w-4 opacity-70" aria-hidden="true" />
                  </Link>
                );
              })}

              <div className="mt-8 space-y-3 border-b border-ivory/12 pb-8">
                <p className="text-[11px] tracking-[0.2em] text-gold uppercase">
                  Collections
                </p>
                <div className="grid grid-cols-1 gap-2.5 text-sm text-ivory/80 sm:grid-cols-2">
                  <Link href="/agricultural-land" className="py-1 hover:text-gold">
                    Agricultural Land
                  </Link>
                  <Link href="/mango-orchards" className="py-1 hover:text-gold">
                    Mango Orchards
                  </Link>
                  <Link href="/bungalows-villas" className="py-1 hover:text-gold">
                    Bungalows &amp; Villas
                  </Link>
                  <Link href="/sea-view-properties" className="py-1 hover:text-gold">
                    Sea View Properties
                  </Link>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/properties"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-gold px-5 py-3 text-xs font-semibold tracking-[0.14em] text-forest uppercase"
                >
                  <span>Explore All Properties</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/sell-property"
                  className="inline-flex min-h-12 items-center justify-center border border-ivory/30 px-5 py-3 text-xs font-medium tracking-[0.14em] text-ivory uppercase"
                >
                  List Your Property
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
