-- নোটিশ মুছে ফেলার অনুমতি (শুধু Super Admin) — Supabase > SQL Editor-এ একবার চালান
alter table public.notices enable row level security;
drop policy if exists "Super admins delete notices" on public.notices;
create policy "Super admins delete notices" on public.notices
for delete to authenticated
using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.role = 'super_admin' and p.is_active));
