import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { categorySchema } from "@/lib/validation";
import { adminDeleteCategory, adminUpsertCategory, getCategories } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ categories: await getCategories(true) });
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = categorySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid category." },
      { status: 400 }
    );
  }
  const saved = await adminUpsertCategory({
    ...parsed.data,
    id: body.id || undefined,
    marathi_label: parsed.data.marathi_label || null,
    seo_title: parsed.data.seo_title || null,
    seo_description: parsed.data.seo_description || null,
  });
  return NextResponse.json({ category: saved });
}

export async function DELETE(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ error: "Missing id" }, { status: 400 });
  await adminDeleteCategory(id);
  return NextResponse.json({ ok: true });
}
