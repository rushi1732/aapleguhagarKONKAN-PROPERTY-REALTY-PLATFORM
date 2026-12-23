-- Covering indexes on foreign key columns + clean non-overlapping seo_pages RLS
create index if not exists idx_enquiries_property_id on public.enquiries (property_id);
create index if not exists idx_site_visits_enquiry_id on public.site_visits (enquiry_id);
create index if not exists idx_site_visits_property_id on public.site_visits (property_id);

drop policy if exists "seo_pages_admin_all" on public.seo_pages;
create policy "seo_pages_admin_insert" on public.seo_pages for insert to authenticated with check ((select private.is_admin()));
create policy "seo_pages_admin_update" on public.seo_pages for update to authenticated using ((select private.is_admin())) with check ((select private.is_admin()));
create policy "seo_pages_admin_delete" on public.seo_pages for delete to authenticated using ((select private.is_admin()));
