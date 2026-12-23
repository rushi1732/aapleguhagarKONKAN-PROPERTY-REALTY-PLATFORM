import React from "react";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { AdminLoginForm } from "@/components/admin/AdminLoginForm";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  const existing = await getAdminSession();
  if (existing) redirect("/admin");

  return <AdminLoginForm demoMode={!isSupabaseConfigured()} />;
}
