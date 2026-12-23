"use client";

import React, { useState } from "react";
import { MessageCircle, Save, Trash2 } from "lucide-react";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { formatDateShort } from "@/lib/format";
import type { Enquiry, EnquiryStatus } from "@/lib/types";

export function EnquiriesManager({
  initialEnquiries,
}: {
  initialEnquiries: Enquiry[];
}) {
  const [items, setItems] = useState<Enquiry[]>(initialEnquiries);
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [editing, setEditing] = useState<Enquiry | null>(null);
  const [noteDraft, setNoteDraft] = useState("");
  const [statusDraft, setStatusDraft] = useState<EnquiryStatus>("new");
  const [deleteTarget, setDeleteTarget] = useState<Enquiry | null>(null);

  const visible = items.filter((e) => {
    if (statusFilter !== "all" && e.status !== statusFilter) return false;
    if (dateFilter && !e.created_at.startsWith(dateFilter)) return false;
    return true;
  });

  const openManage = (e: Enquiry) => {
    setEditing(e);
    setStatusDraft(e.status);
    setNoteDraft(e.internal_notes || "");
  };

  const saveUpdate = async () => {
    if (!editing) return;
    const res = await fetch("/api/admin/enquiries", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        status: statusDraft,
        internal_notes: noteDraft,
      }),
    });
    if (res.ok) {
      const { enquiry } = await res.json();
      setItems((prev) => prev.map((x) => (x.id === editing.id ? enquiry : x)));
      setEditing(null);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/enquiries?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Enquiry Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Track buyer enquiries, phone numbers, site visit requests, and private follow-up notes.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            aria-label="Filter enquiries by date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
          />
          {dateFilter && (
            <button
              type="button"
              onClick={() => setDateFilter("")}
              className="rounded-md border border-slate-200 bg-white px-2.5 py-2 text-xs text-slate-600 hover:bg-slate-50"
            >
              Clear date
            </button>
          )}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="visit_scheduled">Visit Scheduled</option>
            <option value="closed">Closed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Type / Visit Date</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Date</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visible.map((e) => (
              <tr key={e.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-900">{e.customer_name}</p>
                  <p className="text-xs text-slate-600 tabular-nums">{e.phone_number}</p>
                  {e.email && <p className="text-[11px] text-slate-400">{e.email}</p>}
                </td>
                <td className="px-4 py-3 text-xs text-slate-700">
                  <p className="font-mono font-medium text-forest">{e.property_code || "General"}</p>
                  <p className="truncate max-w-[200px] text-slate-500">{e.message}</p>
                </td>
                <td className="px-4 py-3 text-xs capitalize text-slate-600">
                  <p>{e.enquiry_type.replace("_", " ")}</p>
                  {e.preferred_date && <p className="text-slate-400">{e.preferred_date}</p>}
                </td>
                <td className="px-4 py-3">
                  <span className="inline-flex rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium capitalize text-slate-800">
                    {e.status.replace("_", " ")}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-slate-500 tabular-nums">
                  {formatDateShort(e.created_at)}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-2">
                    <a
                      href={`https://wa.me/${e.phone_number.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Message ${e.customer_name} on WhatsApp`}
                      className="rounded border border-slate-200 p-1.5 text-emerald-700 hover:bg-emerald-50"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => openManage(e)}
                      className="rounded border border-slate-200 px-2.5 py-1 text-xs font-medium text-forest hover:bg-slate-100"
                    >
                      Manage
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(e)}
                      aria-label="Delete enquiry"
                      className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <NativeDialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        titleId="manage-enquiry-title"
        title={`Manage Enquiry · ${editing?.reference_code || ""}`}
      >
        {editing && (
          <div className="space-y-4 text-sm">
            <div className="rounded bg-slate-50 p-3 text-xs text-slate-700 space-y-1">
              <p><strong>{editing.customer_name}</strong> ({editing.phone_number})</p>
              <p>{editing.message || "No message entered."}</p>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Status</label>
              <select
                value={statusDraft}
                onChange={(e) => setStatusDraft(e.target.value as EnquiryStatus)}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="visit_scheduled">Visit Scheduled</option>
                <option value="closed">Closed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Internal Notes</label>
              <textarea
                rows={4}
                value={noteDraft}
                onChange={(e) => setNoteDraft(e.target.value)}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
                placeholder="Private call outcome, site visit feedback, next action..."
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded border border-slate-300 px-4 py-2 text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={saveUpdate}
                className="inline-flex items-center gap-1.5 rounded bg-forest px-5 py-2 text-sm font-medium text-ivory hover:bg-forest-soft"
              >
                <Save className="h-4 w-4" /> Save Update
              </button>
            </div>
          </div>
        )}
      </NativeDialog>

      <NativeDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        titleId="confirm-delete-enquiry"
        title="Delete Enquiry?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-slate-700">
          Delete enquiry <strong>{deleteTarget?.reference_code}</strong> permanently?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" autoFocus onClick={() => setDeleteTarget(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">
            Cancel
          </button>
          <button type="button" onClick={confirmDelete} className="rounded bg-danger px-4 py-2 text-sm text-ivory">
            Delete
          </button>
        </div>
      </NativeDialog>
    </div>
  );
}
