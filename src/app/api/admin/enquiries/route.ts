import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { enquiryUpdateSchema } from "@/lib/validation";
import {
  adminDeleteEnquiry,
  adminGetEnquiries,
  adminUpdateEnquiry,
} from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ enquiries: await adminGetEnquiries() });
}

export async function PATCH(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const id = String(body.id || "");
  const parsed = enquiryUpdateSchema.safeParse(body);
  if (!id || !parsed.success) {
    return NextResponse.json({ error: "Invalid enquiry update." }, { status: 400 });
  }
  const updated = await adminUpdateEnquiry(id, parsed.data);
  return NextResponse.json({ enquiry: updated });
}

export async function DELETE(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const id = searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await adminDeleteEnquiry(id);
  return NextResponse.json({ ok: true });
}
