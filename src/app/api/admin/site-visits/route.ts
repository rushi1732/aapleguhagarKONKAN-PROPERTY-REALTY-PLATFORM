import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { siteVisitUpdateSchema } from "@/lib/validation";
import {
  adminDeleteSiteVisit,
  adminGetSiteVisits,
  adminUpdateSiteVisit,
} from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ visits: await adminGetSiteVisits() });
}

export async function PATCH(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const id = String(body.id || "");
  const parsed = siteVisitUpdateSchema.safeParse(body);
  if (!id || !parsed.success) {
    return NextResponse.json({ error: "Invalid site visit update." }, { status: 400 });
  }
  const updated = await adminUpdateSiteVisit(id, parsed.data);
  return NextResponse.json({ visit: updated });
}

export async function DELETE(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await adminDeleteSiteVisit(id);
  return NextResponse.json({ ok: true });
}
