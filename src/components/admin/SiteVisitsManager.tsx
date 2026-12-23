"use client";

import React, { useState } from "react";
import { CalendarClock, Save, Trash2 } from "lucide-react";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { formatDateShort } from "@/lib/format";
import type { SiteVisit } from "@/lib/types";

export function SiteVisitsManager({
  initialVisits,
}: {
  initialVisits: SiteVisit[];
}) {
  const [items, setItems] = useState<SiteVisit[]>(initialVisits);
  const [editing, setEditing] = useState<SiteVisit | null>(null);
  const [statusDraft, setStatusDraft] = useState<SiteVisit["status"]>("requested");
  const [dateDraft, setDateDraft] = useState("");
  const [notesDraft, setNotesDraft] = useState("");
  const [deleteTarget, setDeleteTarget] = useState<SiteVisit | null>(null);

  const openManage = (v: SiteVisit) => {
    setEditing(v);
    setStatusDraft(v.status);
    setDateDraft(v.preferred_date || "");
    setNotesDraft(v.notes || "");
  };

  const save = async () => {
    if (!editing) return;
    const res = await fetch("/api/admin/site-visits", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        status: statusDraft,
        preferred_date: dateDraft || null,
        notes: notesDraft,
      }),
    });
    if (res.ok) {
      const { visit } = await res.json();
      setItems((prev) => prev.map((x) => (x.id === editing.id ? visit : x)));
      setEditing(null);
    }
  };

  const remove = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/site-visits?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Site Visits</h1>
        <p className="mt-1 text-sm text-slate-500">
          Track scheduled and requested property tours stored in Supabase.
        </p>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Reference / Visitor</th>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Preferred Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {items.map((v) => (
              <tr key={v.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <p className="text-xs font-medium text-forest">{v.reference_code}</p>
                  <p className="font-medium text-slate-900">{v.visitor_name}</p>
                  <p className="text-xs text-slate-500 tabular-nums">{v.phone_number}</p>
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">
                  {v.property_code || "General Visit"}
                </td>
                <td className="px-4 py-3 text-xs text-slate-600 tabular-nums">
                  {v.preferred_date ? formatDateShort(v.preferred_date) : "To be scheduled"}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium capitalize text-slate-800">
                    {v.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => openManage(v)}
                      className="rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-forest hover:bg-slate-100"
                    >
                      Manage
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(v)}
                      aria-label="Delete visit"
                      className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr>
                <td colSpan={5} className="px-4 py-12 text-center text-xs text-slate-400">
                  <CalendarClock className="mx-auto mb-2 h-6 w-6 opacity-50" />
                  No site visit requests recorded yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <NativeDialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        titleId="manage-visit-title"
        title={`Site Visit · ${editing?.reference_code || ""}`}
      >
        <div className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-medium text-slate-700">Status</label>
            <select
              value={statusDraft}
              onChange={(e) => setStatusDraft(e.target.value as SiteVisit["status"])}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="requested">Requested</option>
              <option value="confirmed">Confirmed</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Scheduled Date</label>
            <input
              type="date"
              value={dateDraft}
              onChange={(e) => setDateDraft(e.target.value)}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Notes</label>
            <textarea
              rows={3}
              value={notesDraft}
              onChange={(e) => setNotesDraft(e.target.value)}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">
              Cancel
            </button>
            <button type="button" onClick={save} className="inline-flex items-center gap-1.5 rounded bg-forest px-5 py-2 text-sm text-ivory">
              <Save className="h-4 w-4" /> Save
            </button>
          </div>
        </div>
      </NativeDialog>

      <NativeDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        titleId="confirm-delete-visit"
        title="Delete Site Visit?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-slate-700">
          Remove site visit <strong>{deleteTarget?.reference_code}</strong> permanently?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" autoFocus onClick={() => setDeleteTarget(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">
            Cancel
          </button>
          <button type="button" onClick={remove} className="rounded bg-danger px-4 py-2 text-sm text-ivory">
            Delete
          </button>
        </div>
      </NativeDialog>
    </div>
  );
}
