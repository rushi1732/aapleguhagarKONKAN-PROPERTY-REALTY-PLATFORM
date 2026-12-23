import { NextResponse } from "next/server";
import { sellerSubmissionSchema } from "@/lib/validation";
import { createSellerSubmission } from "@/lib/repository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = sellerSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid submission fields." },
        { status: 400 }
      );
    }
    const result = await createSellerSubmission(parsed.data);
    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("POST /api/seller-submissions error:", err);
    return NextResponse.json(
      { error: "Unable to submit property right now." },
      { status: 500 }
    );
  }
}
