"use client";

import React, { useState } from "react";
import { UploadCloud, CheckCircle2, AlertCircle, X } from "lucide-react";
import { trackSeoEvent } from "@/components/analytics/GoogleAnalytics";
import type { PropertyCategory } from "@/lib/types";

interface SellPropertyFormProps {
  categories: PropertyCategory[];
}

export function SellPropertyForm({ categories }: SellPropertyFormProps) {
  const [ownerName, setOwnerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [email, setEmail] = useState("");
  const [propertyCategory, setPropertyCategory] = useState(
    categories[0]?.name || "Agricultural Land"
  );
  const [village, setVillage] = useState("");
  const [propertyArea, setPropertyArea] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [description, setDescription] = useState("");
  const [additionalInfo, setAdditionalInfo] = useState("");
  const [photoPaths, setPhotoPaths] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [referenceCode, setReferenceCode] = useState<string | null>(null);

  const onFileSelect = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setError(null);
    setUploading(true);
    try {
      const formData = new FormData();
      Array.from(files).slice(0, 6).forEach((f) => formData.append("files", f));
      const res = await fetch("/api/uploads?scope=seller", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to upload photos.");
        return;
      }
      setPhotoPaths((prev) => [...prev, ...(data.urls || [])].slice(0, 8));
    } catch {
      setError("Upload failed. Please try smaller JPEG/PNG/WebP images.");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/seller-submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner_name: ownerName,
          mobile_number: mobileNumber,
          email: email || null,
          property_category: propertyCategory,
          village,
          property_area: propertyArea,
          expected_price: expectedPrice,
          description,
          additional_info: additionalInfo,
          photo_paths: photoPaths,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Please review your details and try again.");
        return;
      }
      setReferenceCode(data.reference_code);
      trackSeoEvent("sell_property_submit", {
        category: propertyCategory,
        village,
      });
      setOwnerName("");
      setMobileNumber("");
      setEmail("");
      setVillage("");
      setPropertyArea("");
      setExpectedPrice("");
      setDescription("");
      setAdditionalInfo("");
      setPhotoPaths([]);
    } catch {
      setError("Network error while submitting your property.");
    } finally {
      setSubmitting(false);
    }
  };

  if (referenceCode) {
    return (
      <div className="border border-success/40 bg-success/5 p-8 sm:p-10">
        <CheckCircle2 className="h-8 w-8 text-success" aria-hidden="true" />
        <p className="mt-4 text-[11px] font-semibold tracking-[0.2em] text-success uppercase">
          Submission Received
        </p>
        <h2 className="mt-2 font-display text-3xl text-forest">
          Reference ID: {referenceCode}
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-charcoal/85">
          Thank you for submitting your property details to Aaple Guhagar. Your
          record has been securely logged inside our consultancy dashboard for
          verification and follow-up. No private details are published publicly.
        </p>
        <button
          type="button"
          onClick={() => setReferenceCode(null)}
          className="mt-6 border border-forest px-6 py-3 text-xs font-medium tracking-[0.14em] text-forest uppercase hover:bg-forest hover:text-ivory transition-colors"
        >
          Submit Another Property
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="sell-name" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Owner Name *
          </label>
          <input
            id="sell-name"
            type="text"
            required
            minLength={2}
            value={ownerName}
            onChange={(e) => setOwnerName(e.target.value)}
            placeholder="Full name of property owner"
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sell-mobile" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Mobile Number *
          </label>
          <input
            id="sell-mobile"
            type="tel"
            required
            pattern="[+0-9\s-]{7,20}"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
            placeholder="+91 98XXXXXXXX"
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm tabular-nums focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sell-email" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Email (Optional)
          </label>
          <input
            id="sell-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="owner@example.com"
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sell-category" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Property Category *
          </label>
          <select
            id="sell-category"
            value={propertyCategory}
            onChange={(e) => setPropertyCategory(e.target.value)}
            className="mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          >
            {categories.map((c) => (
              <option key={c.slug} value={c.name}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="sell-village" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Village / Locality *
          </label>
          <input
            id="sell-village"
            type="text"
            required
            value={village}
            onChange={(e) => setVillage(e.target.value)}
            placeholder="e.g. Hedavi, Velneshwar, Asgoli..."
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sell-area" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Property Area *
          </label>
          <input
            id="sell-area"
            type="text"
            required
            value={propertyArea}
            onChange={(e) => setPropertyArea(e.target.value)}
            placeholder="e.g. 20 Guntha / 2 Acre / 2400 Sq. Ft."
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="sell-price" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
            Expected Price *
          </label>
          <input
            id="sell-price"
            type="text"
            required
            value={expectedPrice}
            onChange={(e) => setExpectedPrice(e.target.value)}
            placeholder="e.g. ₹ 45 Lakh (Negotiable)"
            className="ag-input mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sell-desc" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
          Property Description
        </label>
        <textarea
          id="sell-desc"
          rows={4}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe road access, water availability, plantation trees, construction status, sea proximity, etc."
          className="mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
        />
      </div>

      <div>
        <span className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
          Upload Property Photos (Optional · Up to 8)
        </span>
        <label className="mt-2 flex cursor-pointer flex-col items-center justify-center border border-dashed border-forest/35 bg-parchment/45 px-6 py-8 text-center transition-colors hover:border-gold hover:bg-parchment">
          <UploadCloud className="h-7 w-7 text-gold-dark" aria-hidden="true" />
          <span className="mt-2 text-sm font-medium text-forest">
            {uploading ? "Uploading images..." : "Select JPEG, PNG, or WebP photos"}
          </span>
          <span className="mt-1 text-xs text-muted">
            Max 8 MB per photo. Stored securely for consultancy review.
          </span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            multiple
            className="sr-only"
            disabled={uploading}
            onChange={(e) => onFileSelect(e.target.files)}
          />
        </label>

        {photoPaths.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {photoPaths.map((src, idx) => (
              <div key={`${src}-${idx}`} className="relative h-20 w-28 border border-rule bg-parchment overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt={`Uploaded preview ${idx + 1}`} className="h-full w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setPhotoPaths((prev) => prev.filter((_, i) => i !== idx))}
                  aria-label="Remove uploaded photo"
                  className="absolute top-1 right-1 bg-forest-deep/80 p-1 text-ivory hover:bg-danger"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="sell-extra" className="block text-[11px] font-medium tracking-[0.14em] text-forest uppercase">
          Additional Information
        </label>
        <textarea
          id="sell-extra"
          rows={3}
          value={additionalInfo}
          onChange={(e) => setAdditionalInfo(e.target.value)}
          placeholder="Best time to reach you, document readiness notes, or special requests..."
          className="mt-2 w-full border border-rule bg-ivory px-4 py-3 text-sm focus:border-forest focus:outline-none"
        />
      </div>

      {error && (
        <div
          role="alert"
          className="flex items-start gap-2 border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting || uploading}
        className="inline-flex min-h-12 w-full items-center justify-center bg-forest px-8 py-3.5 text-xs font-semibold tracking-[0.16em] text-ivory uppercase transition-colors hover:bg-forest-soft disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Submitting Property..." : "Submit Property for Review"}
      </button>
    </form>
  );
}
