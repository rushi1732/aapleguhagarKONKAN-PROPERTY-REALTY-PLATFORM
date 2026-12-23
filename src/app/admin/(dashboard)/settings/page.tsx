import React from "react";
import { getAllSeoPages, getSiteSettings } from "@/lib/repository";
import { SettingsManager } from "@/components/admin/SettingsManager";

export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const [settings, seoPages] = await Promise.all([
    getSiteSettings(),
    getAllSeoPages(),
  ]);

  return (
    <SettingsManager initialSettings={settings} initialSeoPages={seoPages} />
  );
}
