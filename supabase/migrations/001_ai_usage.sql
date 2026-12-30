create table public.ai_usage (
  user_id uuid not null references auth.users (id) on delete cascade,
  day date not null default current_date,
  count int not null default 1,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
-- No policies: the table is only reachable through the function below.

create function public.bump_ai_usage(max_count int) returns boolean
language plpgsql security definer set search_path = '' as $$
begin
  insert into public.ai_usage as u (user_id) values (auth.uid())
  on conflict (user_id, day) do update set count = u.count + 1 where u.count < max_count;
  return found;
end $$;

revoke execute on function public.bump_ai_usage(int) from public, anon;
grant execute on function public.bump_ai_usage(int) to authenticated;
