import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { submissionUpdateSchema } from "@/lib/validation";
import { adminGetSellerSubmissions, adminUpdateSubmission } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return NextResponse.json({ submissions: await adminGetSellerSubmissions() });
}

export async function PATCH(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const body = await request.json();
  const id = String(body.id || "");
  const parsed = submissionUpdateSchema.safeParse(body);
  if (!id || !parsed.success) {
    return NextResponse.json({ error: "Invalid submission update." }, { status: 400 });
  }
  const updated = await adminUpdateSubmission(id, parsed.data);
  return NextResponse.json({ submission: updated });
}
