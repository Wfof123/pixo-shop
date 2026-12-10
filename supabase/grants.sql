-- =====================================================================
-- Права доступа для service_role (серверная часть сайта).
-- Нужны, если таблицы создавались в SQL Editor от роли postgres
-- и у service_role не оказалось прав на таблицы.
-- Выполните один раз в SQL Editor после schema.sql.
-- =====================================================================

grant usage on schema public to service_role, anon, authenticated;

grant select, insert, update, delete on all tables in schema public to service_role;
grant usage, select on all sequences in schema public to service_role;

grant select on public.categories to anon, authenticated;
grant select on public.products to anon, authenticated;

grant execute on function public.increment_popularity(uuid, integer) to service_role;

alter default privileges in schema public grant all on tables to service_role;
alter default privileges in schema public grant all on sequences to service_role;
