"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { buildWhatsappUrl } from "@/lib/format";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";

interface WhatsappButtonProps {
  whatsappNumber: string;
  propertyCode?: string | null;
  propertyTitle?: string | null;
  label?: string;
  customMessage?: string;
  variant?: "primary" | "outline" | "dark" | "floating";
  className?: string;
}

export function WhatsappButton({
  whatsappNumber,
  propertyCode,
  propertyTitle,
  label = "WhatsApp Enquiry",
  customMessage,
  variant = "outline",
  className = "",
}: WhatsappButtonProps) {
  const href = buildWhatsappUrl(whatsappNumber, {
    propertyCode,
    propertyTitle,
    customMessage,
  });

  const onClick = () => {
    trackSeoEvent("whatsapp_click", {
      property_code: propertyCode || "general",
      property_title: propertyTitle || undefined,
    });
  };

  if (variant === "floating") {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={onClick}
        aria-label="Enquire on WhatsApp with Aaple Guhagar"
        className={`fixed right-5 bottom-5 z-40 inline-flex h-13 w-13 items-center justify-center rounded-full border border-gold/60 bg-forest text-ivory shadow-lg transition-transform hover:scale-105 hover:bg-forest-soft md:hidden ${className}`}
      >
        <MessageCircle className="h-6 w-6 text-gold" aria-hidden="true" />
      </a>
    );
  }

  const styles =
    variant === "primary"
      ? "bg-forest text-ivory hover:bg-forest-soft border border-forest"
      : variant === "dark"
        ? "bg-gold text-forest hover:bg-ivory border border-gold"
        : "border border-forest/35 text-forest hover:bg-forest hover:text-ivory";

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center justify-center gap-2 px-5 py-2.5 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors ${styles} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
