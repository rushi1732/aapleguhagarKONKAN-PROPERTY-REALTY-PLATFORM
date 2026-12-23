import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const ALLOWED_TYPES = new Map([
  ["image/jpeg", ".jpg"],
  ["image/png", ".png"],
  ["image/webp", ".webp"],
  ["image/avif", ".avif"],
]);
const MAX_BYTES = 10 * 1024 * 1024; // 10MB matching Supabase bucket limit
const PROPERTY_BUCKET = "property-images";
const SELLER_BUCKET = "seller-uploads";

export async function POST(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const scope = searchParams.get("scope") === "property" ? "property" : "seller";

    if (scope === "property") {
      const session = await getAdminSession();
      if (!session) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    const formData = await request.formData();
    const rawFiles = formData.getAll("files");
    const files = rawFiles.filter((f): f is File => f instanceof File);

    if (files.length === 0) {
      return NextResponse.json({ error: "No image files provided." }, { status: 400 });
    }
    if (files.length > 8) {
      return NextResponse.json({ error: "Maximum 8 photos per upload." }, { status: 400 });
    }

    const urls: string[] = [];

    for (const file of files) {
      const ext = ALLOWED_TYPES.get(file.type);
      if (!ext) {
        return NextResponse.json(
          { error: `Unsupported file type: ${file.type}. Use JPEG, PNG, WebP, or AVIF.` },
          { status: 400 }
        );
      }
      if (file.size > MAX_BYTES) {
        return NextResponse.json(
          { error: `File "${file.name}" exceeds the 10 MB limit.` },
          { status: 400 }
        );
      }

      const filename = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;
      const buffer = Buffer.from(await file.arrayBuffer());

      if (isSupabaseConfigured()) {
        const supabase = await createSupabaseServerClient();
        const bucket = scope === "property" ? PROPERTY_BUCKET : SELLER_BUCKET;
        const objectPath = `${scope}/${filename}`;
        const { error } = await supabase.storage
          .from(bucket)
          .upload(objectPath, buffer, {
            contentType: file.type,
            upsert: false,
          });
        if (error) throw new Error(error.message);
        if (bucket === PROPERTY_BUCKET) {
          const { data } = supabase.storage.from(bucket).getPublicUrl(objectPath);
          urls.push(data.publicUrl);
        } else {
          urls.push(`supabase://${SELLER_BUCKET}/${objectPath}`);
        }
      } else {
        const dir = path.join(process.cwd(), "public", "uploads", scope);
        await fs.mkdir(dir, { recursive: true });
        await fs.writeFile(path.join(dir, filename), buffer);
        urls.push(`/uploads/${scope}/${filename}`);
      }
    }

    return NextResponse.json({ urls }, { status: 201 });
  } catch (err) {
    console.error("POST /api/uploads error:", err);
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to store uploaded images." },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  try {
    const { url } = (await request.json()) as { url?: string };
    if (!url) {
      return NextResponse.json({ error: "Missing image url." }, { status: 400 });
    }
    if (isSupabaseConfigured() && url.includes(`/${PROPERTY_BUCKET}/`)) {
      const objectPath = url.split(`/${PROPERTY_BUCKET}/`)[1];
      if (objectPath) {
        const supabase = await createSupabaseServerClient();
        await supabase.storage.from(PROPERTY_BUCKET).remove([objectPath]);
      }
    }
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("DELETE /api/uploads error:", err);
    return NextResponse.json({ error: "Failed to remove image." }, { status: 500 });
  }
}
