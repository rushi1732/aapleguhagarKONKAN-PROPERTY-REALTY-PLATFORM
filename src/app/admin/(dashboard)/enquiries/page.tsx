import React from "react";
import { adminGetEnquiries } from "@/lib/repository";
import { EnquiriesManager } from "@/components/admin/EnquiriesManager";

export const dynamic = "force-dynamic";

export default async function AdminEnquiriesPage() {
  return <EnquiriesManager initialEnquiries={await adminGetEnquiries()} />;
}
