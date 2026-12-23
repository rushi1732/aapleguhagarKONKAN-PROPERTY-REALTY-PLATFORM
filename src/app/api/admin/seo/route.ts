import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { seoPageSchema } from "@/lib/validation";
import { adminUpsertSeoPage, getAllSeoPages } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ seoPages: await getAllSeoPages() });
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const parsed = seoPageSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid SEO entry." },
      { status: 400 }
    );
  }
  const saved = await adminUpsertSeoPage(parsed.data);
  return NextResponse.json({ seoPage: saved });
}
