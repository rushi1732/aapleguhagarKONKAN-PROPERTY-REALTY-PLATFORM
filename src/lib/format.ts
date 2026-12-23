import type { AreaUnit } from "./types";

export function formatInrPrice(price: number, customLabel?: string | null): string {
  if (customLabel && customLabel.trim()) {
    return customLabel.trim();
  }
  if (!Number.isFinite(price) || price <= 0) {
    return "Price on request";
  }
  if (price >= 10000000) {
    const cr = price / 10000000;
    return `₹ ${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(2).replace(/0$/, "")} Cr`;
  }
  if (price >= 100000) {
    const lac = price / 100000;
    return `₹ ${lac % 1 === 0 ? lac.toFixed(0) : lac.toFixed(2).replace(/0$/, "")} Lakh`;
  }
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatArea(value: number, unit: AreaUnit, note?: string | null): string {
  const base = `${Number.isInteger(value) ? value : value.toFixed(1)} ${unit}`;
  return note && note.trim() ? `${base} (${note.trim()})` : base;
}

/** Converts area into square feet for cross-unit minimum area comparisons. */
export function areaToSqFt(value: number, unit: AreaUnit): number {
  switch (unit) {
    case "Acre":
      return value * 43560;
    case "Guntha":
      return value * 1089;
    case "Sq. Ft.":
    default:
      return value;
  }
}

export function buildWhatsappUrl(
  whatsappNumber: string,
  options: {
    propertyCode?: string | null;
    propertyTitle?: string | null;
    customMessage?: string | null;
  } = {}
): string {
  const digits = whatsappNumber.replace(/\D/g, "") || "919579853731";
  let text = options.customMessage?.trim() || "";
  if (!text) {
    if (options.propertyCode) {
      text = `Hello Aaple Guhagar, I am interested in Property ID: ${options.propertyCode}${
        options.propertyTitle ? ` (${options.propertyTitle})` : ""
      }. Please share more details and arrange a site visit.`;
    } else {
      text =
        "Hello Aaple Guhagar, I would like to enquire about Konkan properties and schedule a consultation.";
    }
  }
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function formatDateShort(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function safeGoogleMapsEmbed(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (
      parsed.protocol === "https:" &&
      (parsed.hostname === "www.google.com" ||
        parsed.hostname === "maps.google.com") &&
      parsed.pathname.includes("/maps/embed")
    ) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function safeExternalUrl(url?: string | null): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url.trim());
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}
