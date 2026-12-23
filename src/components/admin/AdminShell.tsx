"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Building2,
  CalendarClock,
  ExternalLink,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings2,
  Tags,
  Upload,
  X,
} from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";
import type { AdminSession } from "@/lib/auth";

const LINKS = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/admin/properties", label: "Properties", icon: Building2 },
  { href: "/admin/enquiries", label: "Enquiries", icon: Inbox },
  { href: "/admin/site-visits", label: "Site Visits", icon: CalendarClock },
  { href: "/admin/submissions", label: "Seller Submissions", icon: Upload },
  { href: "/admin/catalog", label: "Categories & Locations", icon: Tags },
  { href: "/admin/settings", label: "Settings & SEO", icon: Settings2 },
];

export function AdminShell({
  session,
  children,
}: {
  session: AdminSession;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/admin/login");
    router.refresh();
  };

  return (
    <div className="flex min-h-screen bg-[#f5f6f4] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 flex-col border-r border-slate-200 bg-forest text-ivory lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-ivory/10 px-5">
          <BrandMark className="h-7 w-auto shrink-0" />
          <div className="leading-none">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase">
              Aaple Guhagar
            </p>
            <p className="mt-1 text-[10px] tracking-[0.18em] text-gold uppercase">
              Admin Console
            </p>
          </div>
        </div>

        <nav aria-label="Admin Navigation" className="flex-1 space-y-1 px-3 py-5">
          {LINKS.map((item) => {
            const Icon = item.icon;
            const active = item.exact
              ? pathname === item.href
              : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-white/12 text-gold"
                    : "text-ivory/80 hover:bg-white/8 hover:text-ivory"
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-ivory/10 p-4 space-y-3">
          <div className="rounded-md bg-white/6 px-3 py-2 text-[11px] text-ivory/75">
            <p className="font-semibold text-gold uppercase tracking-wider">
              {session.mode === "supabase" ? "Supabase Live" : "Local Demo DB"}
            </p>
            <p className="mt-0.5 truncate">{session.email}</p>
          </div>

          <div className="flex gap-2">
            <Link
              href="/"
              target="_blank"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-ivory/20 px-2.5 py-2 text-xs text-ivory/85 hover:border-gold hover:text-gold"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Site</span>
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="flex flex-1 items-center justify-center gap-1.5 rounded-md border border-ivory/20 px-2.5 py-2 text-xs text-ivory/85 hover:border-danger hover:bg-danger/20 hover:text-ivory"
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative flex w-72 max-w-[82vw] flex-col bg-forest text-ivory shadow-xl">
            <div className="flex h-16 items-center justify-between border-b border-ivory/10 px-5">
              <span className="text-xs font-semibold tracking-[0.16em] uppercase text-gold">
                Admin Console
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close navigation"
                className="p-2 text-ivory/80 hover:text-ivory"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 space-y-1 p-3">
              {LINKS.map((item) => {
                const Icon = item.icon;
                const active = item.exact
                  ? pathname === item.href
                  : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setSidebarOpen(false)}
                    className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium ${
                      active ? "bg-white/12 text-gold" : "text-ivory/80 hover:bg-white/8"
                    }`}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
            <div className="border-t border-ivory/10 p-4">
              <button
                type="button"
                onClick={handleLogout}
                className="flex w-full items-center justify-center gap-2 rounded-md border border-ivory/25 py-2.5 text-xs uppercase tracking-wider text-ivory"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
                <span>Sign Out</span>
              </button>
            </div>
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="rounded-md border border-slate-200 p-2 text-slate-700 hover:bg-slate-50 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="text-xs font-medium tracking-[0.14em] text-slate-500 uppercase">
              Aaple Guhagar Management
            </span>
          </div>

          <div className="flex items-center gap-3">
            {session.mode === "demo" && (
              <span className="hidden rounded-full bg-amber-100 px-3 py-1 text-[11px] font-medium text-amber-900 sm:inline-block">
                Demo JSON Mode — add Supabase keys in .env.local for cloud DB
              </span>
            )}
            <Link
              href="/properties"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">View Public Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
