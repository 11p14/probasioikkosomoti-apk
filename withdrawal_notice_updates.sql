-- Supabase > SQL Editor-এ একবার চালান (আগের SQL ফাইলগুলো আগেই চালানো থাকতে হবে)

-- ১) নোটিশে শুধু ছবি দেওয়া যাবে (শিরোনাম/বিবরণ ঐচ্ছিক)
alter table public.notices alter column title drop not null;
alter table public.notices alter column body  drop not null;

-- ২) উত্তোলন: সদস্যের সঞ্চয় ব্যালেন্সের বেশি উত্তোলন সার্ভারেই আটকানো হবে
--    (ব্রাউজারের চেক ফাঁকি দিলেও ডাটাবেস গ্রহণ করবে না)
--    উত্তোলনযোগ্য = অনুমোদিত জমা − অনুমোদিত উত্তোলন − অপেক্ষমাণ অন্য উত্তোলন
create or replace function public.check_withdrawal_limit()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare dep numeric; wd numeric; pend numeric;
begin
  if new.type <> 'withdrawal' or new.member_id is null or new.status not in ('pending','approved') then
    return new;
  end if;

  -- শুধু অন্য কলাম (যেমন approved_by) বদলালে আবার চেক করার দরকার নেই
  if tg_op = 'UPDATE' then
    if old.type = new.type and old.status = new.status and old.amount = new.amount and old.member_id = new.member_id then
      return new;
    end if;
  end if;

  select coalesce(sum(amount) filter (where type in ('saving_deposit','extra_deposit','special_deposit')), 0),
         coalesce(sum(amount) filter (where type = 'withdrawal'), 0)
    into dep, wd
    from public.transactions
   where member_id = new.member_id and status = 'approved' and id is distinct from new.id;

  select coalesce(sum(amount), 0) into pend
    from public.transactions
   where member_id = new.member_id and type = 'withdrawal' and status = 'pending' and id is distinct from new.id;

  if new.status = 'approved' then
    if new.amount > dep - wd then
      raise exception 'সদস্যের সঞ্চয় ব্যালেন্সের বেশি টাকা উত্তোলন করা যাবে না (ব্যালেন্স: %)', dep - wd;
    end if;
  else
    if new.amount > dep - wd - pend then
      raise exception 'উত্তোলনযোগ্য ব্যালেন্সের বেশি আবেদন করা যাবে না (উত্তোলনযোগ্য: %)', dep - wd - pend;
    end if;
  end if;

  return new;
end;
$$;

-- নামের শুরুতে zz: অন্য ট্রিগারের পরে চলবে, যাতে চূড়ান্ত status দেখে সিদ্ধান্ত নেয়
drop trigger if exists zz_check_withdrawal_limit on public.transactions;
create trigger zz_check_withdrawal_limit
before insert or update on public.transactions
for each row execute function public.check_withdrawal_limit();
