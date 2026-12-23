"use client";

import React, { useState } from "react";
import { Edit3, Plus, Trash2 } from "lucide-react";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { slugify } from "@/lib/format";
import type { KonkanLocation, PropertyCategory, Testimonial } from "@/lib/types";

type Tab = "categories" | "locations" | "testimonials";

export function CatalogManager({
  initialCategories,
  initialLocations,
  initialTestimonials,
}: {
  initialCategories: PropertyCategory[];
  initialLocations: KonkanLocation[];
  initialTestimonials: Testimonial[];
}) {
  const [tab, setTab] = useState<Tab>("categories");
  const [categories, setCategories] = useState(initialCategories);
  const [locations, setLocations] = useState(initialLocations);
  const [testimonials, setTestimonials] = useState(initialTestimonials);
  const [statusMsg, setStatusMsg] = useState<string | null>(null);

  const [catForm, setCatForm] = useState({ name: "", marathi_label: "", tagline: "", hero_image_url: "/images/cat-agricultural-land.jpg", show_on_home: false });
  const [locForm, setLocForm] = useState({ name: "", marathi_name: "", taluka: "Guhagar", district: "Ratnagiri", tagline: "", distance_note: "", image_url: "/images/loc-guhagar.jpg" });
  const [testForm, setTestForm] = useState({ author_name: "", author_location: "", property_context: "", quote: "", is_demo: false });
  const [editingCat, setEditingCat] = useState<PropertyCategory | null>(null);
  const [editingLoc, setEditingLoc] = useState<KonkanLocation | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<{ kind: Tab; id: string; label: string } | null>(null);

  const notify = (msg: string) => {
    setStatusMsg(msg);
    setTimeout(() => setStatusMsg(null), 3500);
  };

  const addCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...catForm,
        slug: slugify(catForm.name),
        description: catForm.tagline,
        sort_order: categories.length + 1,
        is_active: true,
      }),
    });
    if (res.ok) {
      const { category } = await res.json();
      setCategories((prev) => [...prev, category]);
      setCatForm({ name: "", marathi_label: "", tagline: "", hero_image_url: "/images/cat-agricultural-land.jpg", show_on_home: false });
      notify("Category saved.");
    }
  };

  const saveCategoryEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCat) return;
    const res = await fetch("/api/admin/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...editingCat,
        slug: slugify(editingCat.slug || editingCat.name),
      }),
    });
    if (res.ok) {
      const { category } = await res.json();
      setCategories((prev) => prev.map((c) => (c.id === category.id ? category : c)));
      setEditingCat(null);
      notify(`Updated category & SEO for ${category.name}.`);
    }
  };

  const addLocation = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/locations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...locForm,
        slug: slugify(locForm.name),
        description: locForm.tagline,
        sort_order: locations.length + 1,
        show_on_home: true,
        is_active: true,
      }),
    });
    if (res.ok) {
      const { location } = await res.json();
      setLocations((prev) => [...prev, location]);
      setLocForm({ name: "", marathi_name: "", taluka: "Guhagar", district: "Ratnagiri", tagline: "", distance_note: "", image_url: "/images/loc-guhagar.jpg" });
      notify("Location saved.");
    }
  };

  const saveLocationEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingLoc) return;
    const res = await fetch("/api/admin/locations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...editingLoc,
        slug: slugify(editingLoc.slug || editingLoc.name),
      }),
    });
    if (res.ok) {
      const { location } = await res.json();
      setLocations((prev) => prev.map((l) => (l.id === location.id ? location : l)));
      setEditingLoc(null);
      notify(`Updated location & SEO for ${location.name}.`);
    }
  };

  const addTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/testimonials", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...testForm,
        is_published: true,
        sort_order: testimonials.length + 1,
      }),
    });
    if (res.ok) {
      const { testimonial } = await res.json();
      setTestimonials((prev) => [...prev, testimonial]);
      setTestForm({ author_name: "", author_location: "", property_context: "", quote: "", is_demo: false });
      notify("Testimonial saved.");
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/${deleteTarget.kind}?id=${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      if (deleteTarget.kind === "categories") {
        setCategories((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      } else if (deleteTarget.kind === "locations") {
        setLocations((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      } else {
        setTestimonials((prev) => prev.filter((x) => x.id !== deleteTarget.id));
      }
      notify("Entry removed.");
    }
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">
            Categories, Locations &amp; Testimonials
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Configure Konkan property taxonomies, location SEO content, slugs, and client feedback notes.
          </p>
        </div>
        {statusMsg && (
          <span className="rounded-md bg-emerald-50 border border-emerald-200 px-3 py-1.5 text-xs font-medium text-emerald-800">
            {statusMsg}
          </span>
        )}
      </div>

      <div className="flex gap-2 border-b border-slate-200">
        {([
          ["categories", "Property Categories"],
          ["locations", "Villages & Locations"],
          ["testimonials", "Testimonials"],
        ] as Array<[Tab, string]>).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => setTab(key)}
            className={`border-b-2 px-4 py-2.5 text-sm font-medium transition-colors ${
              tab === key
                ? "border-forest text-forest"
                : "border-transparent text-slate-500 hover:text-slate-900"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === "categories" && (
        <div className="space-y-6">
          <form onSubmit={addCategory} className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:grid-cols-5">
            <input required value={catForm.name} onChange={(e) => setCatForm({ ...catForm, name: e.target.value })} placeholder="Category Name" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <input value={catForm.marathi_label} onChange={(e) => setCatForm({ ...catForm, marathi_label: e.target.value })} placeholder="Marathi Label" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <input value={catForm.tagline} onChange={(e) => setCatForm({ ...catForm, tagline: e.target.value })} placeholder="Short Tagline" className="rounded border border-slate-300 px-3 py-2 text-sm sm:col-span-2" />
            <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest-soft">
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
            {categories.map((c) => (
              <div key={c.id} className="flex items-center justify-between px-5 py-3.5 text-sm">
                <div>
                  <p className="font-medium text-slate-900">
                    {c.name} {c.marathi_label && <span className="font-marathi text-xs text-slate-500">({c.marathi_label})</span>}
                  </p>
                  <p className="text-xs text-slate-500">/{c.slug} · {c.seo_title || c.tagline}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingCat({ ...c })}
                    aria-label={`Edit SEO for ${c.name}`}
                    className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-forest"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget({ kind: "categories", id: c.id, label: c.name })}
                    aria-label={`Delete ${c.name}`}
                    className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "locations" && (
        <div className="space-y-6">
          <form onSubmit={addLocation} className="grid grid-cols-1 gap-3 rounded-lg border border-slate-200 bg-white p-5 sm:grid-cols-6">
            <input required value={locForm.name} onChange={(e) => setLocForm({ ...locForm, name: e.target.value })} placeholder="Village / Town" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <input value={locForm.marathi_name} onChange={(e) => setLocForm({ ...locForm, marathi_name: e.target.value })} placeholder="Marathi" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <input required value={locForm.taluka} onChange={(e) => setLocForm({ ...locForm, taluka: e.target.value })} placeholder="Taluka" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            <input value={locForm.tagline} onChange={(e) => setLocForm({ ...locForm, tagline: e.target.value })} placeholder="Tagline" className="rounded border border-slate-300 px-3 py-2 text-sm sm:col-span-2" />
            <button type="submit" className="inline-flex items-center justify-center gap-1.5 rounded bg-forest px-4 py-2 text-sm font-medium text-ivory hover:bg-forest-soft">
              <Plus className="h-4 w-4" /> Add
            </button>
          </form>

          <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
            {locations.map((l) => (
              <div key={l.id} className="flex items-center justify-between px-5 py-3.5 text-sm">
                <div>
                  <p className="font-medium text-slate-900">
                    {l.name} <span className="text-xs font-normal text-slate-500">· Tal. {l.taluka}, {l.district}</span>
                  </p>
                  <p className="text-xs text-slate-500">/locations/{l.slug} · {l.seo_title || l.tagline}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => setEditingLoc({ ...l })}
                    aria-label={`Edit SEO for ${l.name}`}
                    className="rounded p-1.5 text-slate-500 hover:bg-slate-100 hover:text-forest"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget({ kind: "locations", id: l.id, label: l.name })}
                    aria-label={`Delete ${l.name}`}
                    className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-danger"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "testimonials" && (
        <div className="space-y-6">
          <form onSubmit={addTestimonial} className="space-y-3 rounded-lg border border-slate-200 bg-white p-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <input required value={testForm.author_name} onChange={(e) => setTestForm({ ...testForm, author_name: e.target.value })} placeholder="Client Name" className="rounded border border-slate-300 px-3 py-2 text-sm" />
              <input value={testForm.author_location} onChange={(e) => setTestForm({ ...testForm, author_location: e.target.value })} placeholder="City" className="rounded border border-slate-300 px-3 py-2 text-sm" />
              <input value={testForm.property_context} onChange={(e) => setTestForm({ ...testForm, property_context: e.target.value })} placeholder="Property Context" className="rounded border border-slate-300 px-3 py-2 text-sm" />
            </div>
            <textarea required minLength={10} rows={3} value={testForm.quote} onChange={(e) => setTestForm({ ...testForm, quote: e.target.value })} placeholder="Verified client quote..." className="w-full rounded border border-slate-300 px-3 py-2 text-sm" />
            <div className="flex items-center justify-between">
              <label className="inline-flex items-center gap-2 text-xs text-slate-600">
                <input type="checkbox" checked={testForm.is_demo} onChange={(e) => setTestForm({ ...testForm, is_demo: e.target.checked })} />
                Label as Placeholder / Demo
              </label>
              <button type="submit" className="inline-flex items-center gap-1.5 rounded bg-forest px-5 py-2 text-sm font-medium text-ivory hover:bg-forest-soft">
                <Plus className="h-4 w-4" /> Add Testimonial
              </button>
            </div>
          </form>

          <div className="divide-y divide-slate-100 rounded-lg border border-slate-200 bg-white">
            {testimonials.map((t) => (
              <div key={t.id} className="flex items-start justify-between gap-4 px-5 py-4 text-sm">
                <div>
                  <p className="font-medium text-slate-900">
                    {t.author_name}{" "}
                    {t.is_demo && (
                      <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900">
                        DEMO
                      </span>
                    )}
                  </p>
                  <p className="mt-1 text-xs text-slate-600">&ldquo;{t.quote}&rdquo;</p>
                </div>
                <button
                  type="button"
                  onClick={() => setDeleteTarget({ kind: "testimonials", id: t.id, label: t.author_name })}
                  aria-label="Delete testimonial"
                  className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Category SEO Edit Dialog */}
      <NativeDialog
        open={Boolean(editingCat)}
        onClose={() => setEditingCat(null)}
        titleId="edit-category-seo"
        title={`Edit Category & SEO: ${editingCat?.name || ""}`}
        maxWidthClass="max-w-2xl"
      >
        {editingCat && (
          <form onSubmit={saveCategoryEdit} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">Name</label>
                <input required value={editingCat.name} onChange={(e) => setEditingCat({ ...editingCat, name: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">URL Slug</label>
                <input required value={editingCat.slug} onChange={(e) => setEditingCat({ ...editingCat, slug: slugify(e.target.value) })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">SEO Title</label>
                <input value={editingCat.seo_title || ""} onChange={(e) => setEditingCat({ ...editingCat, seo_title: e.target.value })} placeholder="Category page meta title" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">Meta Description</label>
                <textarea rows={2} value={editingCat.seo_description || ""} onChange={(e) => setEditingCat({ ...editingCat, seo_description: e.target.value })} placeholder="Category page meta description" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">SEO Content Block</label>
                <textarea rows={4} value={editingCat.seo_content || ""} onChange={(e) => setEditingCat({ ...editingCat, seo_content: e.target.value })} placeholder="Helpful local context shown on category landing pages..." className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditingCat(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="rounded bg-forest px-5 py-2 text-sm font-medium text-ivory hover:bg-forest-soft">Save Category SEO</button>
            </div>
          </form>
        )}
      </NativeDialog>

      {/* Location SEO Edit Dialog */}
      <NativeDialog
        open={Boolean(editingLoc)}
        onClose={() => setEditingLoc(null)}
        titleId="edit-location-seo"
        title={`Edit Location & SEO: ${editingLoc?.name || ""}`}
        maxWidthClass="max-w-2xl"
      >
        {editingLoc && (
          <form onSubmit={saveLocationEdit} className="space-y-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-medium text-slate-700">Location Name</label>
                <input required value={editingLoc.name} onChange={(e) => setEditingLoc({ ...editingLoc, name: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">URL Slug (/locations/...)</label>
                <input required value={editingLoc.slug} onChange={(e) => setEditingLoc({ ...editingLoc, slug: slugify(e.target.value) })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Taluka</label>
                <input required value={editingLoc.taluka} onChange={(e) => setEditingLoc({ ...editingLoc, taluka: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-700">Distance Note</label>
                <input value={editingLoc.distance_note} onChange={(e) => setEditingLoc({ ...editingLoc, distance_note: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">SEO Title</label>
                <input value={editingLoc.seo_title || ""} onChange={(e) => setEditingLoc({ ...editingLoc, seo_title: e.target.value })} placeholder="e.g. Property in Guhagar | Land & Homes – Aaple Guhagar" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">Meta Description</label>
                <textarea rows={2} value={editingLoc.seo_description || ""} onChange={(e) => setEditingLoc({ ...editingLoc, seo_description: e.target.value })} placeholder="Meta description for /locations/[slug]" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-slate-700">Location SEO Content</label>
                <textarea rows={4} value={editingLoc.seo_content || ""} onChange={(e) => setEditingLoc({ ...editingLoc, seo_content: e.target.value })} placeholder="Original local accessibility, terrain, and buyer notes..." className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <button type="button" onClick={() => setEditingLoc(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">Cancel</button>
              <button type="submit" className="rounded bg-forest px-5 py-2 text-sm font-medium text-ivory hover:bg-forest-soft">Save Location SEO</button>
            </div>
          </form>
        )}
      </NativeDialog>

      <NativeDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        titleId="confirm-delete-catalog"
        title="Confirm Removal"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-slate-700">
          Remove <strong>{deleteTarget?.label}</strong> permanently?
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" autoFocus onClick={() => setDeleteTarget(null)} className="rounded border border-slate-300 px-4 py-2 text-sm">
            Cancel
          </button>
          <button type="button" onClick={confirmDelete} className="rounded bg-danger px-4 py-2 text-sm text-ivory">
            Remove
          </button>
        </div>
      </NativeDialog>
    </div>
  );
}
