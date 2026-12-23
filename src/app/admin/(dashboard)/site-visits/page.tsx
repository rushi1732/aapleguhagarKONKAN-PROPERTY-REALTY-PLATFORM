import React from "react";
import { adminGetSiteVisits } from "@/lib/repository";
import { SiteVisitsManager } from "@/components/admin/SiteVisitsManager";

export const dynamic = "force-dynamic";

export default async function AdminSiteVisitsPage() {
  return <SiteVisitsManager initialVisits={await adminGetSiteVisits()} />;
}
