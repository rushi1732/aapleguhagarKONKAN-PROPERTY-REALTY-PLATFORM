"use client";

import { useEffect } from "react";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";

export function PropertyViewTracker({
  propertyCode,
  category,
  village,
  priceInr,
}: {
  propertyCode: string;
  category: string;
  village: string;
  priceInr: number;
}) {
  useEffect(() => {
    trackSeoEvent("property_view", {
      property_code: propertyCode,
      category,
      village,
      price_inr: priceInr,
    });
  }, [propertyCode, category, village, priceInr]);

  return null;
}
