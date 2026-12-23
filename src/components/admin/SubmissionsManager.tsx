"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { formatDateShort } from "@/lib/format";
import type { SellerSubmission, SubmissionStatus } from "@/lib/types";

export function SubmissionsManager({
  initialSubmissions,
}: {
  initialSubmissions: SellerSubmission[];
}) {
  const [items, setItems] = useState(initialSubmissions);
  const [editing, setEditing] = useState<SellerSubmission | null>(null);
  const [statusDraft, setStatusDraft] = useState<SubmissionStatus>("pending");
  const [noteDraft, setNoteDraft] = useState("");

  const openReview = (s: SellerSubmission) => {
    setEditing(s);
    setStatusDraft(s.status);
    setNoteDraft(s.internal_notes || "");
  };

  const save = async () => {
    if (!editing) return;
    const res = await fetch("/api/admin/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        id: editing.id,
        status: statusDraft,
        internal_notes: noteDraft,
      }),
    });
    if (res.ok) {
      const { submission } = await res.json();
      setItems((prev) => prev.map((x) => (x.id === editing.id ? submission : x)));
      setEditing(null);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Seller Submissions</h1>
        <p className="mt-1 text-sm text-slate-500">
          Review properties submitted through the public Sell Your Property form.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {items.map((s) => (
          <article key={s.id} className="rounded-lg border border-slate-200 bg-white p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-xs text-forest font-semibold">{s.reference_code}</p>
                <h2 className="mt-1 text-base font-semibold text-slate-900">{s.owner_name}</h2>
                <p className="text-xs text-slate-500 tabular-nums">{s.mobile_number}</p>
              </div>
              <span className="rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium capitalize text-amber-800">
                {s.status}
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-3 border-y border-slate-100 py-3 text-xs">
              <div>
                <dt className="text-slate-400">Category</dt>
                <dd className="font-medium text-slate-800">{s.property_category}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Village</dt>
                <dd className="font-medium text-slate-800">{s.village}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Area</dt>
                <dd className="font-medium text-slate-800">{s.property_area}</dd>
              </div>
              <div>
                <dt className="text-slate-400">Expected Price</dt>
                <dd className="font-medium text-slate-800 tabular-nums">{s.expected_price}</dd>
              </div>
            </dl>

            <p className="text-xs leading-relaxed text-slate-600">{s.description}</p>

            {s.photo_paths?.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {s.photo_paths.map((p, idx) =>
                  p.startsWith("supabase://") ? (
                    <span key={idx} className="rounded bg-slate-100 px-2 py-1 text-[11px] text-slate-600">
                      Private Photo #{idx + 1}
                    </span>
                  ) : (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img key={idx} src={p} alt="" className="h-14 w-20 rounded border object-cover" />
                  )
                )}
              </div>
            )}

            <div className="flex items-center justify-between pt-1 text-xs text-slate-400">
              <span className="tabular-nums">Received {formatDateShort(s.created_at)}</span>
              <button
                type="button"
                onClick={() => openReview(s)}
                className="rounded border border-slate-200 px-3 py-1.5 font-medium text-forest hover:bg-slate-50"
              >
                Update Review
              </button>
            </div>
          </article>
        ))}
      </div>

      <NativeDialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        titleId="review-submission-title"
        title={`Review ${editing?.reference_code || ""}`}
      >
        <div className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-medium text-slate-700">Status</label>
            <select
              value={statusDraft}
              onChange={(e) => setStatusDraft(e.target.value as SubmissionStatus)}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="pending">Pending</option>
              <option value="reviewing">Reviewing</option>
              <option value="approved">Approved for Listing</option>
              <option value="declined">Declined</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Internal Review Notes</label>
            <textarea
              rows={4}
              value={noteDraft}
              onChange={(e) => setNoteDraft(e.target.value)}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">
              Cancel
            </button>
            <button
              type="button"
              onClick={save}
              className="inline-flex items-center gap-1.5 rounded bg-forest px-5 py-2 text-sm font-medium text-ivory"
            >
              <Save className="h-4 w-4" /> Save
            </button>
          </div>
        </div>
      </NativeDialog>
    </div>
  );
}
