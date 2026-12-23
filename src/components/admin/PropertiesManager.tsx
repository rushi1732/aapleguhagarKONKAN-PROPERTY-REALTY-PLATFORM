"use client";

import React, { useState } from "react";
import {
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Search,
  Star,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { NativeDialog } from "@/components/ui/NativeDialog";
import { formatArea, formatInrPrice, slugify } from "@/lib/format";
import type {
  AreaUnit,
  KonkanLocation,
  Property,
  PropertyCategory,
  PropertyStatus,
  PublicDocumentItem,
  TransactionType,
} from "@/lib/types";

type AdminProperty = Property & {
  private_document_notes?: string;
  owner_contact_private?: string;
};

interface PropertiesManagerProps {
  initialProperties: AdminProperty[];
  categories: PropertyCategory[];
  locations: KonkanLocation[];
}

const emptyDraft = (defaultCategory: string) => ({
  property_code: "",
  slug: "",
  title: "",
  short_description: "",
  description: "",
  category_slug: defaultCategory,
  district: "Ratnagiri",
  taluka: "Guhagar",
  village: "Guhagar",
  full_address: "",
  location_slug: "guhagar",
  price_inr: 0,
  price_label: "",
  is_price_negotiable: true,
  area_value: 10,
  area_unit: "Guntha" as AreaUnit,
  area_display_note: "",
  land_type: "",
  transaction_type: "Sale" as TransactionType,
  status: "available" as PropertyStatus,
  is_published: false,
  is_featured: false,
  is_demo: false,
  road_access: true,
  road_access_note: "",
  water_availability: true,
  water_note: "",
  electricity_availability: true,
  electricity_note: "",
  sea_view: false,
  distance_to_beach: "",
  ownership_summary: "",
  public_documents: [
    { label: "7/12 Extract (Satbara)", status: "Available on verification", visible: true },
  ] as PublicDocumentItem[],
  amenitiesText: "",
  highlightsText: "",
  cover_image_url: "/images/cat-agricultural-land.jpg",
  gallery_images: [] as string[],
  videoUrlsText: "",
  google_maps_embed_url: "",
  google_maps_link: "",
  seo_title: "",
  seo_description: "",
  focus_keyword: "",
  canonical_url: "",
  meta_robots: "index,follow" as "index,follow" | "noindex,follow" | "noindex,nofollow",
  cover_image_alt: "",
  sort_order: 0,
  private_document_notes: "",
  owner_contact_private: "",
});

export function PropertiesManager({
  initialProperties,
  categories,
  locations,
}: PropertiesManagerProps) {
  const [items, setItems] = useState<AdminProperty[]>(initialProperties);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState(() => emptyDraft(categories[0]?.slug || "agricultural-land"));
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminProperty | null>(null);

  const filtered = items.filter((p) => {
    if (statusFilter !== "all" && p.status !== statusFilter) return false;
    if (search.trim()) {
      const n = search.toLowerCase();
      return (
        p.property_code.toLowerCase().includes(n) ||
        p.title.toLowerCase().includes(n) ||
        p.village.toLowerCase().includes(n)
      );
    }
    return true;
  });

  const openCreate = () => {
    setEditingId(null);
    setError(null);
    setDraft(emptyDraft(categories[0]?.slug || "agricultural-land"));
    setModalOpen(true);
  };

  const openEdit = (p: AdminProperty) => {
    setEditingId(p.id);
    setError(null);
    setDraft({
      property_code: p.property_code,
      slug: p.slug,
      title: p.title,
      short_description: p.short_description,
      description: p.description,
      category_slug: p.category_slug,
      district: p.district,
      taluka: p.taluka,
      village: p.village,
      full_address: p.full_address || "",
      location_slug: p.location_slug || "",
      price_inr: p.price_inr,
      price_label: p.price_label || "",
      is_price_negotiable: p.is_price_negotiable,
      area_value: p.area_value,
      area_unit: p.area_unit,
      area_display_note: p.area_display_note || "",
      land_type: p.land_type,
      transaction_type: p.transaction_type,
      status: p.status,
      is_published: p.is_published,
      is_featured: p.is_featured,
      is_demo: p.is_demo,
      road_access: p.road_access,
      road_access_note: p.road_access_note,
      water_availability: p.water_availability,
      water_note: p.water_note,
      electricity_availability: p.electricity_availability,
      electricity_note: p.electricity_note,
      sea_view: p.sea_view,
      distance_to_beach: p.distance_to_beach || "",
      ownership_summary: p.ownership_summary,
      public_documents: p.public_documents || [],
      amenitiesText: (p.amenities || []).join("\n"),
      highlightsText: (p.highlights || []).join("\n"),
      cover_image_url: p.cover_image_url,
      gallery_images: p.gallery_images || [],
      videoUrlsText: (p.video_urls || []).join("\n"),
      google_maps_embed_url: p.google_maps_embed_url || "",
      google_maps_link: p.google_maps_link || "",
      seo_title: p.seo_title || "",
      seo_description: p.seo_description || "",
      focus_keyword: p.focus_keyword || "",
      canonical_url: p.canonical_url || "",
      meta_robots: (p.meta_robots || "index,follow") as "index,follow" | "noindex,follow" | "noindex,nofollow",
      cover_image_alt: p.cover_image_alt || "",
      sort_order: p.sort_order,
      private_document_notes: p.private_document_notes || "",
      owner_contact_private: p.owner_contact_private || "",
    });
    setModalOpen(true);
  };

  const quickPatch = async (id: string, patch: Partial<AdminProperty>) => {
    const res = await fetch(`/api/admin/properties/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(patch),
    });
    if (!res.ok) return;
    const { property } = await res.json();
    setItems((prev) => prev.map((x) => (x.id === id ? { ...x, ...property } : x)));
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const res = await fetch(`/api/admin/properties/${deleteTarget.id}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setItems((prev) => prev.filter((x) => x.id !== deleteTarget.id));
    }
    setDeleteTarget(null);
  };

  const handleImageUpload = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);
    try {
      const fd = new FormData();
      Array.from(files).forEach((f) => fd.append("files", f));
      const res = await fetch("/api/uploads?scope=property", {
        method: "POST",
        body: fd,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Upload failed");
        return;
      }
      const urls: string[] = data.urls || [];
      setDraft((prev) => ({
        ...prev,
        cover_image_url: prev.cover_image_url || urls[0] || "",
        gallery_images: [...prev.gallery_images, ...urls],
      }));
    } catch {
      setError("Network error during upload.");
    } finally {
      setUploading(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const payload = {
      property_code: draft.property_code.trim() || undefined,
      slug: draft.slug.trim() || slugify(draft.title),
      title: draft.title,
      short_description: draft.short_description,
      description: draft.description,
      category_slug: draft.category_slug,
      district: draft.district,
      taluka: draft.taluka,
      village: draft.village,
      full_address: draft.full_address,
      location_slug: draft.location_slug || null,
      price_inr: Number(draft.price_inr) || 0,
      price_label: draft.price_label || null,
      is_price_negotiable: draft.is_price_negotiable,
      area_value: Number(draft.area_value) || 1,
      area_unit: draft.area_unit,
      area_display_note: draft.area_display_note || null,
      land_type: draft.land_type,
      transaction_type: draft.transaction_type,
      status: draft.status,
      is_published: draft.is_published,
      is_featured: draft.is_featured,
      is_demo: draft.is_demo,
      road_access: draft.road_access,
      road_access_note: draft.road_access_note,
      water_availability: draft.water_availability,
      water_note: draft.water_note,
      electricity_availability: draft.electricity_availability,
      electricity_note: draft.electricity_note,
      sea_view: draft.sea_view,
      distance_to_beach: draft.distance_to_beach || null,
      ownership_summary: draft.ownership_summary,
      public_documents: draft.public_documents.filter((d) => d.label.trim()),
      amenities: draft.amenitiesText.split("\n").map((s) => s.trim()).filter(Boolean),
      highlights: draft.highlightsText.split("\n").map((s) => s.trim()).filter(Boolean),
      cover_image_url: draft.cover_image_url,
      gallery_images:
        draft.gallery_images.length > 0
          ? draft.gallery_images
          : draft.cover_image_url
            ? [draft.cover_image_url]
            : [],
      video_urls: draft.videoUrlsText.split("\n").map((s) => s.trim()).filter(Boolean),
      google_maps_embed_url: draft.google_maps_embed_url || null,
      google_maps_link: draft.google_maps_link || null,
      seo_title: draft.seo_title || null,
      seo_description: draft.seo_description || null,
      focus_keyword: draft.focus_keyword || "",
      canonical_url: draft.canonical_url || null,
      meta_robots: draft.meta_robots,
      cover_image_alt: draft.cover_image_alt || "",
      sort_order: Number(draft.sort_order) || 0,
      private_document_notes: draft.private_document_notes,
      owner_contact_private: draft.owner_contact_private,
    };

    try {
      const res = await fetch(
        editingId ? `/api/admin/properties/${editingId}` : "/api/admin/properties",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save property.");
        return;
      }
      if (editingId) {
        setItems((prev) => prev.map((x) => (x.id === editingId ? { ...x, ...data.property } : x)));
      } else {
        setItems((prev) => [data.property, ...prev]);
      }
      setModalOpen(false);
    } catch {
      setError("Network error while saving property.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-semibold text-slate-900">Property Management</h1>
          <p className="mt-1 text-sm text-slate-500">
            Create, edit, publish, feature, upload media, and control public document visibility.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center justify-center gap-2 rounded-md bg-forest px-4 py-2.5 text-sm font-medium text-ivory hover:bg-forest-soft"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>Add Property</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[220px] max-w-sm">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by Property ID, title, or village..."
            className="w-full rounded-md border border-slate-200 bg-white py-2 pr-3 pl-9 text-sm"
          />
        </div>
        <select
          aria-label="Filter by availability"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
        >
          <option value="all">All Statuses</option>
          <option value="available">Available</option>
          <option value="reserved">Reserved</option>
          <option value="sold">Sold</option>
        </select>
      </div>

      <div className="overflow-x-auto rounded-lg border border-slate-200 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs text-slate-500">
            <tr>
              <th className="px-4 py-3 font-medium">Property</th>
              <th className="px-4 py-3 font-medium">Location &amp; Area</th>
              <th className="px-4 py-3 font-medium">Price</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Visibility</th>
              <th className="px-4 py-3 font-medium text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-slate-50/70">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={p.cover_image_url || "/images/hero-guhagar-coast.jpg"}
                      alt=""
                      className="h-12 w-16 shrink-0 rounded object-cover bg-slate-100"
                    />
                    <div className="min-w-0">
                      <p className="truncate font-medium text-slate-900 max-w-[260px]">
                        {p.title}
                      </p>
                      <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                        <span className="font-mono font-medium text-forest">
                          {p.property_code}
                        </span>
                        {p.is_demo && (
                          <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-900">
                            DEMO
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-xs text-slate-600">
                  <p className="font-medium text-slate-800">{p.village}</p>
                  <p className="tabular-nums">{formatArea(p.area_value, p.area_unit)}</p>
                </td>
                <td className="px-4 py-3 text-xs font-medium text-slate-900 tabular-nums">
                  {formatInrPrice(p.price_inr, p.price_label)}
                </td>
                <td className="px-4 py-3">
                  <select
                    aria-label={`Change status for ${p.property_code}`}
                    value={p.status}
                    onChange={(e) =>
                      quickPatch(p.id, { status: e.target.value as PropertyStatus })
                    }
                    className={`rounded border px-2 py-1 text-xs font-medium ${
                      p.status === "sold"
                        ? "border-red-200 bg-red-50 text-red-800"
                        : p.status === "reserved"
                          ? "border-amber-200 bg-amber-50 text-amber-900"
                          : "border-emerald-200 bg-emerald-50 text-emerald-800"
                    }`}
                  >
                    <option value="available">Available</option>
                    <option value="reserved">Reserved</option>
                    <option value="sold">Sold</option>
                  </select>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => quickPatch(p.id, { is_published: !p.is_published })}
                      title={p.is_published ? "Unpublish" : "Publish"}
                      className={`inline-flex items-center gap-1 rounded border px-2 py-1 text-[11px] font-medium ${
                        p.is_published
                          ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                          : "border-slate-200 bg-slate-100 text-slate-600"
                      }`}
                    >
                      {p.is_published ? (
                        <><Eye className="h-3 w-3" /> Live</>
                      ) : (
                        <><EyeOff className="h-3 w-3" /> Draft</>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => quickPatch(p.id, { is_featured: !p.is_featured })}
                      title="Toggle featured on homepage"
                      aria-label="Toggle featured"
                      className={`rounded border p-1.5 ${
                        p.is_featured
                          ? "border-amber-300 bg-amber-50 text-amber-600"
                          : "border-slate-200 text-slate-400 hover:text-amber-600"
                      }`}
                    >
                      <Star className={`h-3.5 w-3.5 ${p.is_featured ? "fill-amber-500" : ""}`} />
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(p)}
                      aria-label={`Edit ${p.property_code}`}
                      className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-forest"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDeleteTarget(p)}
                      aria-label={`Delete ${p.property_code}`}
                      className="rounded p-1.5 text-slate-500 hover:bg-red-50 hover:text-danger"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create / Edit Property Modal */}
      <NativeDialog
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        titleId="property-editor-title"
        title={editingId ? `Edit ${draft.property_code}` : "Add New Property"}
        maxWidthClass="max-w-4xl"
        lightDismiss={false}
      >
        <form onSubmit={handleSave} className="max-h-[75vh] space-y-6 overflow-y-auto pr-1">
          {error && (
            <div role="alert" className="rounded border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="block text-xs font-medium text-slate-700">Property ID (auto if blank)</label>
              <input
                type="text"
                value={draft.property_code}
                onChange={(e) => setDraft({ ...draft, property_code: e.target.value })}
                placeholder="AG-010"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm font-mono"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">Title *</label>
              <input
                type="text"
                required
                value={draft.title}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    title: e.target.value,
                    slug: editingId ? draft.slug : slugify(e.target.value),
                  })
                }
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-700">SEO Slug *</label>
              <input
                type="text"
                required
                value={draft.slug}
                onChange={(e) => setDraft({ ...draft, slug: slugify(e.target.value) })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Category</label>
              <select
                value={draft.category_slug}
                onChange={(e) => setDraft({ ...draft, category_slug: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.slug} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-slate-700">District</label>
              <input
                type="text"
                value={draft.district}
                onChange={(e) => setDraft({ ...draft, district: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Taluka</label>
              <input
                type="text"
                value={draft.taluka}
                onChange={(e) => setDraft({ ...draft, taluka: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Village *</label>
              <input
                type="text"
                required
                value={draft.village}
                onChange={(e) => setDraft({ ...draft, village: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Atlas Location</label>
              <select
                value={draft.location_slug}
                onChange={(e) => setDraft({ ...draft, location_slug: e.target.value })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="">None</option>
                {locations.map((l) => (
                  <option key={l.slug} value={l.slug}>{l.name}</option>
                ))}
              </select>
            </div>
            <div className="sm:col-span-4">
              <label className="block text-xs font-medium text-slate-700">Full Address</label>
              <input
                type="text"
                value={draft.full_address}
                onChange={(e) => setDraft({ ...draft, full_address: e.target.value })}
                placeholder="Landmark, road, village, taluka, district..."
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
            <div>
              <label className="block text-xs font-medium text-slate-700">Price (INR) *</label>
              <input
                type="number"
                min={0}
                value={draft.price_inr}
                onChange={(e) => setDraft({ ...draft, price_inr: Number(e.target.value) })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Display Price Label</label>
              <input
                type="text"
                value={draft.price_label}
                onChange={(e) => setDraft({ ...draft, price_label: e.target.value })}
                placeholder="e.g. ₹ 45 Lakh"
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Area Value *</label>
              <input
                type="number"
                min={0.1}
                step={0.1}
                required
                value={draft.area_value}
                onChange={(e) => setDraft({ ...draft, area_value: Number(e.target.value) })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700">Unit</label>
              <select
                value={draft.area_unit}
                onChange={(e) => setDraft({ ...draft, area_unit: e.target.value as AreaUnit })}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              >
                <option value="Guntha">Guntha</option>
                <option value="Acre">Acre</option>
                <option value="Sq. Ft.">Sq. Ft.</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 rounded border border-slate-200 bg-slate-50 p-3 text-xs">
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.is_published} onChange={(e) => setDraft({ ...draft, is_published: e.target.checked })} /> Published</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.is_featured} onChange={(e) => setDraft({ ...draft, is_featured: e.target.checked })} /> Featured</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.is_demo} onChange={(e) => setDraft({ ...draft, is_demo: e.target.checked })} /> Sample / Demo Tag</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.sea_view} onChange={(e) => setDraft({ ...draft, sea_view: e.target.checked })} /> Sea View</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.road_access} onChange={(e) => setDraft({ ...draft, road_access: e.target.checked })} /> Road Access</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.water_availability} onChange={(e) => setDraft({ ...draft, water_availability: e.target.checked })} /> Water Available</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.electricity_availability} onChange={(e) => setDraft({ ...draft, electricity_availability: e.target.checked })} /> Electricity</label>
            <label className="flex items-center gap-2"><input type="checkbox" checked={draft.is_price_negotiable} onChange={(e) => setDraft({ ...draft, is_price_negotiable: e.target.checked })} /> Negotiable</label>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">Short Description</label>
            <textarea
              rows={2}
              value={draft.short_description}
              onChange={(e) => setDraft({ ...draft, short_description: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700">Detailed Description</label>
            <textarea
              rows={4}
              value={draft.description}
              onChange={(e) => setDraft({ ...draft, description: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          {/* Media Upload */}
          <div className="rounded border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Property Media &amp; Cover Image
              </p>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded bg-forest px-3 py-1.5 text-xs font-medium text-ivory hover:bg-forest-soft">
                <UploadCloud className="h-3.5 w-3.5" />
                <span>{uploading ? "Uploading..." : "Upload Photos"}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/avif"
                  multiple
                  className="sr-only"
                  onChange={(e) => handleImageUpload(e.target.files)}
                />
              </label>
            </div>
            <input
              type="text"
              value={draft.cover_image_url}
              onChange={(e) => setDraft({ ...draft, cover_image_url: e.target.value })}
              placeholder="Cover image URL (or select thumbnail below)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            {draft.gallery_images.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {draft.gallery_images.map((url, idx) => (
                  <div key={`${url}-${idx}`} className={`relative h-16 w-24 overflow-hidden rounded border-2 ${draft.cover_image_url === url ? "border-gold" : "border-slate-200"}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={url} alt="" className="h-full w-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setDraft({ ...draft, cover_image_url: url })}
                      className="absolute bottom-0 inset-x-0 bg-forest/80 text-[9px] text-ivory py-0.5"
                    >
                      {draft.cover_image_url === url ? "Cover" : "Set Cover"}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        fetch("/api/uploads", {
                          method: "DELETE",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({ url }),
                        }).catch(() => undefined);
                        setDraft({
                          ...draft,
                          gallery_images: draft.gallery_images.filter((_, i) => i !== idx),
                          cover_image_url:
                            draft.cover_image_url === url
                              ? draft.gallery_images.filter((_, i) => i !== idx)[0] || ""
                              : draft.cover_image_url,
                        });
                      }}
                      aria-label="Remove image"
                      className="absolute top-0.5 right-0.5 rounded bg-black/70 p-0.5 text-white"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
            <textarea
              rows={2}
              value={draft.videoUrlsText}
              onChange={(e) => setDraft({ ...draft, videoUrlsText: e.target.value })}
              placeholder="Optional video URLs (one per line)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
          </div>

          {/* Public Documents Visibility */}
          <div className="rounded border border-slate-200 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                Public Document Visibility
              </p>
              <button
                type="button"
                onClick={() =>
                  setDraft({
                    ...draft,
                    public_documents: [
                      ...draft.public_documents,
                      { label: "", status: "On request", visible: true },
                    ],
                  })
                }
                className="text-xs font-medium text-forest hover:underline"
              >
                + Add Document Row
              </button>
            </div>
            {draft.public_documents.map((doc, idx) => (
              <div key={idx} className="grid grid-cols-12 items-center gap-2">
                <input
                  type="text"
                  value={doc.label}
                  onChange={(e) => {
                    const next = [...draft.public_documents];
                    next[idx] = { ...doc, label: e.target.value };
                    setDraft({ ...draft, public_documents: next });
                  }}
                  placeholder="Document name (e.g. 7/12 Extract)"
                  className="col-span-5 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={doc.status}
                  onChange={(e) => {
                    const next = [...draft.public_documents];
                    next[idx] = { ...doc, status: e.target.value };
                    setDraft({ ...draft, public_documents: next });
                  }}
                  placeholder="Status shown publicly"
                  className="col-span-4 rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
                <label className="col-span-2 flex items-center gap-1 text-[11px]">
                  <input
                    type="checkbox"
                    checked={doc.visible}
                    onChange={(e) => {
                      const next = [...draft.public_documents];
                      next[idx] = { ...doc, visible: e.target.checked };
                      setDraft({ ...draft, public_documents: next });
                    }}
                  />
                  Public
                </label>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      public_documents: draft.public_documents.filter((_, i) => i !== idx),
                    })
                  }
                  className="col-span-1 text-slate-400 hover:text-danger"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
            <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
              <textarea
                rows={2}
                value={draft.private_document_notes}
                onChange={(e) => setDraft({ ...draft, private_document_notes: e.target.value })}
                placeholder="Private admin-only legal/document notes (never public)"
                className="w-full rounded border border-amber-300 bg-amber-50/40 px-3 py-2 text-xs"
              />
              <input
                type="text"
                value={draft.owner_contact_private}
                onChange={(e) => setDraft({ ...draft, owner_contact_private: e.target.value })}
                placeholder="Private seller contact (never public)"
                className="w-full rounded border border-amber-300 bg-amber-50/40 px-3 py-2 text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <textarea
              rows={3}
              value={draft.amenitiesText}
              onChange={(e) => setDraft({ ...draft, amenitiesText: e.target.value })}
              placeholder="Amenities (one per line)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <textarea
              rows={3}
              value={draft.highlightsText}
              onChange={(e) => setDraft({ ...draft, highlightsText: e.target.value })}
              placeholder="Highlights (one per line)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.google_maps_link}
              onChange={(e) => setDraft({ ...draft, google_maps_link: e.target.value })}
              placeholder="Google Maps share URL"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.google_maps_embed_url}
              onChange={(e) => setDraft({ ...draft, google_maps_embed_url: e.target.value })}
              placeholder="Google Maps embed URL (https://www.google.com/maps/embed?...)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.seo_title}
              onChange={(e) => setDraft({ ...draft, seo_title: e.target.value })}
              placeholder="SEO Meta Title"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.seo_description}
              onChange={(e) => setDraft({ ...draft, seo_description: e.target.value })}
              placeholder="SEO Meta Description"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.focus_keyword}
              onChange={(e) => setDraft({ ...draft, focus_keyword: e.target.value })}
              placeholder="Focus Keyword (e.g. Agricultural Land in Guhagar)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.cover_image_alt}
              onChange={(e) => setDraft({ ...draft, cover_image_alt: e.target.value })}
              placeholder="Cover Image ALT Text (for Google Images)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={draft.canonical_url}
              onChange={(e) => setDraft({ ...draft, canonical_url: e.target.value })}
              placeholder="Canonical URL override (leave blank for automatic)"
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            />
            <select
              aria-label="Robots indexing setting"
              value={draft.meta_robots}
              onChange={(e) =>
                setDraft({
                  ...draft,
                  meta_robots: e.target.value as "index,follow" | "noindex,follow" | "noindex,nofollow",
                })
              }
              className="w-full rounded border border-slate-300 px-3 py-2 text-xs"
            >
              <option value="index,follow">Index &amp; Follow (Default)</option>
              <option value="noindex,follow">Noindex, Follow</option>
              <option value="noindex,nofollow">Noindex, Nofollow</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 border-t border-slate-200 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded border border-slate-300 px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || uploading}
              className="rounded bg-forest px-6 py-2 text-sm font-medium text-ivory hover:bg-forest-soft disabled:opacity-60"
            >
              {saving ? "Saving..." : editingId ? "Save Changes" : "Create Property"}
            </button>
          </div>
        </form>
      </NativeDialog>

      {/* Delete Confirmation Dialog (Cancel autofocused per Modern Web Guidance) */}
      <NativeDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        titleId="confirm-delete-property"
        title="Delete Property?"
        maxWidthClass="max-w-md"
      >
        <p className="text-sm text-slate-700">
          Are you sure you want to permanently delete{" "}
          <strong>{deleteTarget?.property_code}</strong> ({deleteTarget?.title})?
          This action cannot be undone.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            autoFocus
            onClick={() => setDeleteTarget(null)}
            className="rounded border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={confirmDelete}
            className="rounded bg-danger px-4 py-2 text-sm font-medium text-ivory hover:opacity-90"
          >
            Delete Permanently
          </button>
        </div>
      </NativeDialog>
    </div>
  );
}
