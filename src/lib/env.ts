export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://aapleguhagar.store"
).replace(/\/$/, "");

export function isSupabaseConfigured(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  return Boolean(url && key && url.startsWith("http"));
}

export function getSupabaseEnv() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const publishableKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";
  return { url, publishableKey };
}

export function isDemoMode(): boolean {
  return !isSupabaseConfigured();
}

export function getDefaultWhatsappNumber(): string {
  return (
    process.env.NEXT_PUBLIC_DEFAULT_WHATSAPP_NUMBER || "919579853731"
  ).replace(/\D/g, "");
}

export function getDemoAdminCredentials() {
  return {
    email: process.env.DEMO_ADMIN_EMAIL || "admin@aapleguhagar.store",
    password: process.env.DEMO_ADMIN_PASSWORD || "aapleguhagar-demo",
    secret:
      process.env.DEMO_SESSION_SECRET ||
      "local-demo-only-secret-change-in-production-env-32chars",
  };
}
