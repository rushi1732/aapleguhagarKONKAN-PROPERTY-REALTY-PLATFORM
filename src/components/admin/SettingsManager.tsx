"use client";

import React, { useState } from "react";
import { Save } from "lucide-react";
import type { SeoPageConfig, SiteSettings } from "@/lib/types";

export function SettingsManager({
  initialSettings,
  initialSeoPages,
}: {
  initialSettings: SiteSettings;
  initialSeoPages: SeoPageConfig[];
}) {
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);
  const [seoPages, setSeoPages] = useState<SeoPageConfig[]>(initialSeoPages);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const saveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setMessage(null);
    try {
      const res = await fetch("/api/admin/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(settings),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save settings.");
        return;
      }
      setSettings(data.settings);
      setMessage("Website settings saved successfully.");
    } catch {
      setError("Network error while saving settings.");
    } finally {
      setSaving(false);
    }
  };

  const saveSeoPage = async (seo: SeoPageConfig) => {
    const res = await fetch("/api/admin/seo", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(seo),
    });
    if (res.ok) {
      setMessage(`SEO updated for ${seo.route_path}`);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-slate-900">Settings, Banners &amp; SEO</h1>
        <p className="mt-1 text-sm text-slate-500">
          Configure WhatsApp number, contact information, social links, homepage hero
          banners, and per-page SEO metadata.
        </p>
      </div>

      {message && (
        <div className="rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800">
          {message}
        </div>
      )}
      {error && (
        <div role="alert" className="rounded-md border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={saveSettings} className="space-y-6 rounded-lg border border-slate-200 bg-white p-6">
        <h2 className="border-b border-slate-100 pb-3 text-base font-semibold text-slate-900">
          Brand, Contact &amp; WhatsApp Configuration
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Brand Name</label>
            <input type="text" required value={settings.brand_name} onChange={(e) => setSettings({ ...settings, brand_name: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">WhatsApp Number (digits w/ country code)</label>
            <input type="text" required value={settings.whatsapp_number} onChange={(e) => setSettings({ ...settings, whatsapp_number: e.target.value.replace(/\D/g, "") })} placeholder="919579853731" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm font-mono" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Display Phone</label>
            <input type="text" value={settings.phone_display} onChange={(e) => setSettings({ ...settings, phone_display: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Email</label>
            <input type="email" required value={settings.email} onChange={(e) => setSettings({ ...settings, email: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700">Office Address</label>
            <input type="text" value={settings.office_address} onChange={(e) => setSettings({ ...settings, office_address: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Office Hours</label>
            <input type="text" value={settings.office_hours} onChange={(e) => setSettings({ ...settings, office_hours: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div className="flex items-end pb-2">
            <label className="inline-flex items-center gap-2 text-sm text-slate-700">
              <input type="checkbox" checked={settings.demo_banner_enabled} onChange={(e) => setSettings({ ...settings, demo_banner_enabled: e.target.checked })} />
              Show Demo Preview Notice Strip on Homepage
            </label>
          </div>
        </div>

        <h2 className="border-b border-slate-100 pt-4 pb-3 text-base font-semibold text-slate-900">
          Social Media Links
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {(["instagram", "facebook", "youtube", "linkedin"] as const).map((key) => (
            <div key={key}>
              <label className="block text-xs font-medium capitalize text-slate-700">{key}</label>
              <input
                type="text"
                value={settings.social_links?.[key] || ""}
                onChange={(e) =>
                  setSettings({
                    ...settings,
                    social_links: { ...settings.social_links, [key]: e.target.value },
                  })
                }
                placeholder={`https://${key}.com/...`}
                className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>

        <h2 className="border-b border-slate-100 pt-4 pb-3 text-base font-semibold text-slate-900">
          Homepage Hero &amp; Banner Media
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Hero Eyebrow</label>
            <input type="text" value={settings.hero_eyebrow} onChange={(e) => setSettings({ ...settings, hero_eyebrow: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Hero Headline</label>
            <input type="text" value={settings.hero_headline} onChange={(e) => setSettings({ ...settings, hero_headline: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700">Hero Subtitle</label>
            <textarea rows={2} value={settings.hero_subtitle} onChange={(e) => setSettings({ ...settings, hero_subtitle: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Hero Image URL</label>
            <input type="text" value={settings.hero_image_url} onChange={(e) => setSettings({ ...settings, hero_image_url: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Optional Hero Video URL (MP4)</label>
            <input type="text" value={settings.hero_video_url} onChange={(e) => setSettings({ ...settings, hero_video_url: e.target.value })} placeholder="Leave blank for aerial photo" className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">CTA Headline</label>
            <input type="text" value={settings.cta_headline} onChange={(e) => setSettings({ ...settings, cta_headline: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">CTA Banner Image URL</label>
            <input type="text" value={settings.cta_image_url} onChange={(e) => setSettings({ ...settings, cta_image_url: e.target.value })} className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono" />
          </div>
        </div>

        <h2 className="border-b border-slate-100 pt-4 pb-3 text-base font-semibold text-slate-900">
          Google Search Console, GA4 Analytics &amp; Technical SEO
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700">Default SEO Title (Homepage Fallback)</label>
            <input
              type="text"
              value={settings.default_seo_title}
              onChange={(e) => setSettings({ ...settings, default_seo_title: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Default Social Sharing (OG) Image URL</label>
            <input
              type="text"
              value={settings.default_og_image_url || ""}
              onChange={(e) => setSettings({ ...settings, default_og_image_url: e.target.value })}
              placeholder="/images/hero-guhagar-coast.jpg"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700">Default Meta Description</label>
            <textarea
              rows={2}
              value={settings.default_seo_description}
              onChange={(e) => setSettings({ ...settings, default_seo_description: e.target.value })}
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Google Site Verification Token (GSC)</label>
            <input
              type="text"
              value={settings.google_site_verification || ""}
              onChange={(e) => setSettings({ ...settings, google_site_verification: e.target.value })}
              placeholder="Paste token from Search Console (optional)"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700">Google Analytics 4 Measurement ID</label>
            <input
              type="text"
              value={settings.ga4_measurement_id || ""}
              onChange={(e) => setSettings({ ...settings, ga4_measurement_id: e.target.value })}
              placeholder="G-XXXXXXXXXX"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-slate-700">
              Extra Robots.txt Disallow Paths (comma or newline separated — /admin and /api/ are always disallowed)
            </label>
            <input
              type="text"
              value={settings.robots_disallow_paths || ""}
              onChange={(e) => setSettings({ ...settings, robots_disallow_paths: e.target.value })}
              placeholder="/admin, /api/"
              className="mt-1 w-full rounded border border-slate-300 px-3 py-2 text-xs font-mono"
            />
          </div>
          <div className="sm:col-span-2 flex flex-wrap gap-4 pt-1 text-xs">
            <a href="/sitemap.xml" target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline underline-offset-4 hover:text-gold-dark">
              View Live Sitemap (/sitemap.xml)
            </a>
            <a href="/robots.txt" target="_blank" rel="noopener noreferrer" className="font-medium text-forest underline underline-offset-4 hover:text-gold-dark">
              View Live Robots (/robots.txt)
            </a>
          </div>
        </div>

        <div className="flex justify-end border-t border-slate-100 pt-4">
          <button type="submit" disabled={saving} className="inline-flex items-center gap-2 rounded bg-forest px-6 py-2.5 text-sm font-medium text-ivory hover:bg-forest-soft disabled:opacity-60">
            <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save Settings"}
          </button>
        </div>
      </form>

      {/* Per-page SEO editor */}
      <section className="rounded-lg border border-slate-200 bg-white p-6 space-y-5">
        <h2 className="border-b border-slate-100 pb-3 text-base font-semibold text-slate-900">
          Page SEO Titles &amp; Meta Descriptions
        </h2>
        <div className="space-y-4">
          {seoPages.map((seo, idx) => (
            <div key={seo.route_path} className="grid grid-cols-1 gap-3 border-b border-slate-100 pb-4 last:border-b-0 sm:grid-cols-12 sm:items-end">
              <div className="sm:col-span-2">
                <p className="text-xs font-semibold text-slate-800">{seo.page_label}</p>
                <p className="font-mono text-[11px] text-slate-400">{seo.route_path}</p>
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[10px] uppercase tracking-wider text-slate-500">Meta Title</label>
                <input
                  type="text"
                  value={seo.meta_title}
                  onChange={(e) => {
                    const next = [...seoPages];
                    next[idx] = { ...seo, meta_title: e.target.value };
                    setSeoPages(next);
                  }}
                  className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-4">
                <label className="block text-[10px] uppercase tracking-wider text-slate-500">Meta Description</label>
                <input
                  type="text"
                  value={seo.meta_description}
                  onChange={(e) => {
                    const next = [...seoPages];
                    next[idx] = { ...seo, meta_description: e.target.value };
                    setSeoPages(next);
                  }}
                  className="mt-1 w-full rounded border border-slate-300 px-2.5 py-1.5 text-xs"
                />
              </div>
              <div className="sm:col-span-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => saveSeoPage(seo)}
                  className="rounded border border-forest px-3 py-1.5 text-xs font-medium text-forest hover:bg-forest hover:text-ivory transition-colors"
                >
                  Save SEO
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
