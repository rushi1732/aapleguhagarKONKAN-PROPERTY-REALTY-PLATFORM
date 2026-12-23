import { NextResponse } from "next/server";
import { enquirySchema } from "@/lib/validation";
import { createEnquiry } from "@/lib/repository";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = enquirySchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid enquiry fields." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const result = await createEnquiry({
      property_id: data.property_id || null,
      property_code: data.property_code || null,
      property_title: data.property_title || null,
      customer_name: data.customer_name,
      phone_number: data.phone_number,
      email: data.email || null,
      enquiry_type: data.enquiry_type,
      preferred_date: data.preferred_date || null,
      message: data.message,
      source_page: data.source_page,
    });

    return NextResponse.json(result, { status: 201 });
  } catch (err) {
    console.error("POST /api/enquiries error:", err);
    return NextResponse.json(
      { error: "Unable to record enquiry right now." },
      { status: 500 }
    );
  }
}
