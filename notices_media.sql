-- নোটিশে ছবি ও লিংক — Supabase > SQL Editor-এ একবার চালান
alter table public.notices add column if not exists image_url text;
alter table public.notices add column if not exists link_url text;

insert into storage.buckets (id, name, public) values ('notice-images','notice-images',true)
on conflict (id) do update set public = true;

drop policy if exists "Public read notice images" on storage.objects;
create policy "Public read notice images" on storage.objects for select
using (bucket_id = 'notice-images');

drop policy if exists "Super admins upload notice images" on storage.objects;
create policy "Super admins upload notice images" on storage.objects for insert to authenticated
with check (bucket_id = 'notice-images' and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin' and p.is_active));

drop policy if exists "Super admins delete notice images" on storage.objects;
create policy "Super admins delete notice images" on storage.objects for delete to authenticated
using (bucket_id = 'notice-images' and exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin' and p.is_active));
