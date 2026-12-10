-- =====================================================================
-- Ограничение частоты запросов (защита от перебора пароля и спама заказами).
-- Работает на уровне базы, поэтому действует для всех экземпляров сайта.
-- Выполните один раз в SQL Editor.
-- =====================================================================

create table if not exists public.rate_limits (
  key    text primary key,
  count  integer not null default 0,
  until  timestamptz not null
);

alter table public.rate_limits enable row level security;
revoke all on table public.rate_limits from anon, authenticated;

create or replace function public.hit_rate_limit(p_key text, p_limit integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_count integer;
begin
  insert into public.rate_limits (key, count, until)
  values (p_key, 1, now() + make_interval(secs => p_window_seconds))
  on conflict (key) do update
    set count = case when public.rate_limits.until < now() then 1 else public.rate_limits.count + 1 end,
        until = case when public.rate_limits.until < now() then now() + make_interval(secs => p_window_seconds) else public.rate_limits.until end
  returning count into v_count;

  -- редкая уборка старых записей
  if random() < 0.01 then
    delete from public.rate_limits where until < now() - interval '1 day';
  end if;

  return v_count <= p_limit;
end;
$$;

revoke all on function public.hit_rate_limit(text, integer, integer) from public, anon, authenticated;
grant execute on function public.hit_rate_limit(text, integer, integer) to service_role;
