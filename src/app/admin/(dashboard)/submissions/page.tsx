import React from "react";
import { adminGetSellerSubmissions } from "@/lib/repository";
import { SubmissionsManager } from "@/components/admin/SubmissionsManager";

export const dynamic = "force-dynamic";

export default async function AdminSubmissionsPage() {
  return <SubmissionsManager initialSubmissions={await adminGetSellerSubmissions()} />;
}
