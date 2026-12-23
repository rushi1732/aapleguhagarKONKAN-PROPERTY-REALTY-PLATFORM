import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  CheckCircle2,
  Inbox,
  Layers,
  Upload,
} from "lucide-react";
import {
  adminGetDashboardMetrics,
  adminGetEnquiries,
  adminGetSellerSubmissions,
} from "@/lib/repository";
import { formatDateShort } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage() {
  const [metrics, enquiries, submissions] = await Promise.all([
    adminGetDashboardMetrics(),
    adminGetEnquiries(),
    adminGetSellerSubmissions(),
  ]);

  const cards = [
    { label: "Total Properties", value: metrics.totalProperties, icon: Layers, tone: "text-slate-900" },
    { label: "Active Properties", value: metrics.activeListings, icon: Building2, tone: "text-emerald-700" },
    { label: "Sold Properties", value: metrics.soldProperties, icon: CheckCircle2, tone: "text-slate-700" },
    { label: "Featured Properties", value: metrics.featuredProperties, icon: Layers, tone: "text-amber-700" },
    { label: "Total Enquiries", value: metrics.totalEnquiries, icon: Inbox, tone: "text-slate-900" },
    { label: "Pending Enquiries", value: metrics.pendingEnquiries, icon: Inbox, tone: "text-amber-700" },
    { label: "Site Visit Requests", value: metrics.totalSiteVisits, icon: CalendarClock, tone: "text-forest" },
    { label: "Seller Submissions", value: metrics.pendingSellerSubmissions, icon: Upload, tone: "text-indigo-700" },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Real-time snapshot of Konkan property listings, buyer enquiries, and
            seller submissions.
          </p>
        </div>
        <Link
          href="/admin/properties"
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest px-4 py-2.5 text-sm font-medium text-ivory hover:bg-forest-soft"
        >
          <span>Manage Properties</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <div key={c.label} className="rounded-lg border border-slate-200 bg-white p-5">
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium text-slate-500">{c.label}</span>
                <Icon className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className={`mt-3 text-3xl font-semibold tabular-nums ${c.tone}`}>
                {c.value}
              </p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Recent Enquiries */}
        <section className="rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Enquiries</h2>
            <Link href="/admin/enquiries" className="text-xs font-medium text-forest hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Customer</th>
                  <th className="px-5 py-2.5 font-medium">Property</th>
                  <th className="px-5 py-2.5 font-medium">Status</th>
                  <th className="px-5 py-2.5 font-medium">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.slice(0, 5).map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-900">{e.customer_name}</p>
                      <p className="text-xs text-slate-500 tabular-nums">{e.phone_number}</p>
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-600">
                      {e.property_code || "General"}
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium capitalize text-slate-700">
                        {e.status.replace("_", " ")}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-500 tabular-nums">
                      {formatDateShort(e.created_at)}
                    </td>
                  </tr>
                ))}
                {enquiries.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-xs text-slate-400">
                      No enquiries recorded yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Seller Submissions */}
        <section className="rounded-lg border border-slate-200 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <h2 className="text-base font-semibold text-slate-900">Recent Seller Submissions</h2>
            <Link href="/admin/submissions" className="text-xs font-medium text-forest hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-100 bg-slate-50 text-xs text-slate-500">
                <tr>
                  <th className="px-5 py-2.5 font-medium">Owner</th>
                  <th className="px-5 py-2.5 font-medium">Village / Category</th>
                  <th className="px-5 py-2.5 font-medium">Status</th>
                  <th className="px-5 py-2.5 font-medium">Ref</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {submissions.slice(0, 5).map((s) => (
                  <tr key={s.id} className="hover:bg-slate-50/60">
                    <td className="px-5 py-3">
                      <p className="font-medium text-slate-900">{s.owner_name}</p>
                      <p className="text-xs text-slate-500 tabular-nums">{s.expected_price}</p>
                    </td>
                    <td className="px-5 py-3 text-xs text-slate-600">
                      {s.village} · {s.property_category}
                    </td>
                    <td className="px-5 py-3">
                      <span className="inline-flex rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium capitalize text-amber-800">
                        {s.status}
                      </span>
                    </td>
                    <td className="px-5 py-3 font-mono text-xs text-slate-500">
                      {s.reference_code}
                    </td>
                  </tr>
                ))}
                {submissions.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-5 py-8 text-center text-xs text-slate-400">
                      No seller submissions yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}
