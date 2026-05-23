-- Product image storage (run in SQL Editor after creating bucket in Dashboard)
-- Dashboard → Storage → New bucket → name: product-images → Public bucket: ON

insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "product_images_public_read" on storage.objects;
create policy "product_images_public_read" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "product_images_admin_write" on storage.objects;
create policy "product_images_admin_write" on storage.objects
  for all using (
    bucket_id = 'product-images' and public.is_admin()
  );
