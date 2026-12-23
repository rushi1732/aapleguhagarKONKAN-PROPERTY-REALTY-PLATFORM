import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { testimonialSchema } from "@/lib/validation";
import {
  adminDeleteTestimonial,
  adminUpsertTestimonial,
  getTestimonials,
} from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ testimonials: await getTestimonials(true) });
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = testimonialSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid testimonial." },
      { status: 400 }
    );
  }
  const saved = await adminUpsertTestimonial({
    ...parsed.data,
    id: body.id || undefined,
  });
  return NextResponse.json({ testimonial: saved });
}

export async function DELETE(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await adminDeleteTestimonial(id);
  return NextResponse.json({ ok: true });
}
