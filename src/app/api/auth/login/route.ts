import { NextResponse } from "next/server";
import {
  DEMO_COOKIE_NAME,
  createDemoSessionToken,
  verifyDemoCredentials,
} from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { email?: string; password?: string };
    const email = (body.email || "").trim();
    const password = body.password || "";

    if (!email || !password) {
      return NextResponse.json(
        { error: "Email and password are required." },
        { status: 400 }
      );
    }

    if (isSupabaseConfigured()) {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error || !data.user) {
        return NextResponse.json(
          { error: "Invalid administrator credentials." },
          { status: 401 }
        );
      }
      const role = data.user.app_metadata?.role;
      if (role !== "admin") {
        await supabase.auth.signOut();
        return NextResponse.json(
          { error: "This account does not have admin privileges." },
          { status: 403 }
        );
      }
      return NextResponse.json({ ok: true, mode: "supabase", email: data.user.email });
    }

    if (!verifyDemoCredentials(email, password)) {
      return NextResponse.json(
        { error: "Invalid demo admin credentials." },
        { status: 401 }
      );
    }

    const token = createDemoSessionToken(email);
    const res = NextResponse.json({ ok: true, mode: "demo", email });
    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");
    res.cookies.set(DEMO_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 12,
    });
    return res;
  } catch (err) {
    console.error("POST /api/auth/login error:", err);
    return NextResponse.json({ error: "Login failed." }, { status: 500 });
  }
}
