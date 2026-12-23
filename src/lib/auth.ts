import crypto from "crypto";
import { cache } from "react";
import { cookies } from "next/headers";
import { getDemoAdminCredentials, isSupabaseConfigured } from "@/lib/env";
import { createSupabaseServerClient } from "@/lib/supabase/server";

export const DEMO_COOKIE_NAME = "ag_demo_session";
const SESSION_TTL_MS = 1000 * 60 * 60 * 12; // 12 hours

export interface AdminSession {
  email: string;
  role: "admin";
  mode: "supabase" | "demo";
}

function signPayload(payload: string, secret: string): string {
  return crypto.createHmac("sha256", secret).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string): boolean {
  const ab = Buffer.from(a);
  const bb = Buffer.from(b);
  if (ab.length !== bb.length) return false;
  return crypto.timingSafeEqual(ab, bb);
}

export function createDemoSessionToken(email: string): string {
  const { secret } = getDemoAdminCredentials();
  const payload = Buffer.from(
    JSON.stringify({ email, role: "admin", exp: Date.now() + SESSION_TTL_MS })
  ).toString("base64url");
  const sig = signPayload(payload, secret);
  return `${payload}.${sig}`;
}

export function verifyDemoSessionToken(token: string | undefined): AdminSession | null {
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const { secret } = getDemoAdminCredentials();
  const expected = signPayload(payload, secret);
  if (!safeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as {
      email?: string;
      role?: string;
      exp?: number;
    };
    if (
      parsed.role !== "admin" ||
      !parsed.email ||
      !parsed.exp ||
      parsed.exp < Date.now()
    ) {
      return null;
    }
    return { email: parsed.email, role: "admin", mode: "demo" };
  } catch {
    return null;
  }
}

export function verifyDemoCredentials(email: string, password: string): boolean {
  const creds = getDemoAdminCredentials();
  const emailOk = safeEqual(email.trim().toLowerCase(), creds.email.trim().toLowerCase());
  const passwordOk = safeEqual(password, creds.password);
  return emailOk && passwordOk;
}

export const getAdminSession = cache(async (): Promise<AdminSession | null> => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const { data, error } = await supabase.auth.getClaims();
      if (error || !data?.claims) return null;
      const claims = data.claims as {
        email?: string;
        app_metadata?: { role?: string };
      };
      if (claims.app_metadata?.role !== "admin") return null;
      return {
        email: claims.email || "admin",
        role: "admin",
        mode: "supabase",
      };
    } catch {
      return null;
    }
  }

  const cookieStore = await cookies();
  return verifyDemoSessionToken(cookieStore.get(DEMO_COOKIE_NAME)?.value);
});

export async function requireAdminSession(): Promise<AdminSession> {
  const session = await getAdminSession();
  if (!session) {
    throw new Error("UNAUTHORIZED");
  }
  return session;
}
