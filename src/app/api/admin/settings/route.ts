import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { siteSettingsSchema } from "@/lib/validation";
import { adminUpdateSiteSettings, getSiteSettings } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ settings: await getSiteSettings() });
}

export async function PUT(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = siteSettingsSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid site settings." },
      { status: 400 }
    );
  }
  const updated = await adminUpdateSiteSettings(parsed.data);
  return NextResponse.json({ settings: updated });
}
