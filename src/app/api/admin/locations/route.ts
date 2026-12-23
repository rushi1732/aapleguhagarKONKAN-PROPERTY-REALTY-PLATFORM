import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { locationSchema } from "@/lib/validation";
import { adminDeleteLocation, adminUpsertLocation, getLocations } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ locations: await getLocations(true) });
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = locationSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid location." },
      { status: 400 }
    );
  }
  const saved = await adminUpsertLocation({
    ...parsed.data,
    id: body.id || undefined,
    marathi_name: parsed.data.marathi_name || null,
  });
  return NextResponse.json({ location: saved });
}

export async function DELETE(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await adminDeleteLocation(id);
  return NextResponse.json({ ok: true });
}
