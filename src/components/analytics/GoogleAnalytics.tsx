"use client";

import React, { useEffect } from "react";
import Script from "next/script";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackSeoEvent(
  eventName:
    | "property_view"
    | "property_search"
    | "whatsapp_click"
    | "enquiry_submit"
    | "sell_property_submit"
    | "contact_click",
  params: Record<string, string | number | boolean | undefined> = {}
) {
  if (typeof window !== "undefined" && typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }
}

export function GoogleAnalytics({ measurementId }: { measurementId?: string }) {
  const id = (measurementId || "").trim();
  const validId = Boolean(id && /^G-[A-Z0-9]+$/i.test(id));

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        trackSeoEvent("contact_click", { channel: "phone", target: href });
      } else if (href.startsWith("mailto:")) {
        trackSeoEvent("contact_click", { channel: "email", target: href });
      }
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!validId) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${id}`}
        strategy="afterInteractive"
      />
      <Script id="ga4-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${id}', { send_page_view: true });`}
      </Script>
    </>
  );
}
