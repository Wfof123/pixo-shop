-- =====================================================================
-- Отметка об оплате заказа.
-- Выполните один раз в SQL Editor.
-- =====================================================================

alter table public.orders
  add column if not exists is_paid boolean not null default false;
