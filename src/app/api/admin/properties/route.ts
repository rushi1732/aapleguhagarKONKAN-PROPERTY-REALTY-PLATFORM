import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { propertyInputSchema } from "@/lib/validation";
import { adminCreateProperty, adminGetAllProperties } from "@/lib/repository";

export async function GET() {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const properties = await adminGetAllProperties();
  return NextResponse.json({ properties });
}

export async function POST(request: Request) {
  if (!(await getAdminSession())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const body = await request.json();
    const parsed = propertyInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid property data." },
        { status: 400 }
      );
    }
    const created = await adminCreateProperty({
      ...parsed.data,
      location_slug: parsed.data.location_slug || null,
      price_label: parsed.data.price_label || null,
      area_display_note: parsed.data.area_display_note || null,
      distance_to_beach: parsed.data.distance_to_beach || null,
      google_maps_embed_url: parsed.data.google_maps_embed_url || null,
      google_maps_link: parsed.data.google_maps_link || null,
      seo_title: parsed.data.seo_title || null,
      seo_description: parsed.data.seo_description || null,
    });
    return NextResponse.json({ property: created }, { status: 201 });
  } catch (err) {
    console.error("POST /api/admin/properties error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create property." },
      { status: 500 }
    );
  }
}
