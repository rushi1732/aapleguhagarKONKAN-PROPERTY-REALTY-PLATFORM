import React from "react";
import type { Metadata } from "next";
import {
  generatePropertyMetadata,
  PropertyDetailView,
} from "@/components/properties/PropertyDetailView";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return generatePropertyMetadata(slug);
}

export default async function LegacyPropertyDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <PropertyDetailView slugParam={slug} />;
}
