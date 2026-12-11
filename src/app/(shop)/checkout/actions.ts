"use server";

import { headers } from "next/headers";
import { deliveryCost } from "@/lib/config";
import { clientIp, hitLimit } from "@/lib/rate-limit";
import { createOrder, getProductsByIds } from "@/lib/store";
import { notifyNewOrder } from "@/lib/telegram";
import type { OrderItem } from "@/lib/types";

export type CheckoutState = {
  ok: boolean;
  number?: number;
  total?: number;
  error?: string;
  fields?: Partial<Record<"name" | "phone" | "telegram" | "city" | "address" | "comment", string>>;
  values?: Record<string, string>;
};

export async function placeOrder(_prev: CheckoutState, form: FormData): Promise<CheckoutState> {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  const tgRaw = get("telegram").replace(/^https?:\/\/(t\.me|telegram\.me)\//i, "").replace(/^@/, "").trim();
  const values = { name: get("name"), phone: get("phone"), telegram: tgRaw, city: get("city"), address: get("address"), comment: get("comment") };

  // ловушка для ботов: скрытое поле должно остаться пустым
  if (get("website")) return { ok: false, error: "Не удалось отправить заказ", values };

  // не более 10 заказов за 10 минут с одного адреса
  const ip = clientIp(await headers());
  if (!(await hitLimit(`order:${ip}`, 10, 600))) {
    return { ok: false, error: "Слишком много заказов подряд. Попробуйте позже.", values };
  }

  const fields: CheckoutState["fields"] = {};
  if (values.name.length < 2 || values.name.length > 80) fields.name = "Введите имя";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) fields.phone = "Введите номер телефона полностью";
  if (!/^[a-zA-Z0-9_]{3,32}$/.test(values.telegram)) fields.telegram = "Укажите ник в Telegram, например @maks";
  if (values.city.length < 2 || values.city.length > 80) fields.city = "Введите город";
  if (values.address.length < 5 || values.address.length > 300) fields.address = "Введите адрес доставки";
  if (values.comment.length > 1000) fields.comment = "Комментарий слишком длинный";
  if (Object.keys(fields).length) return { ok: false, fields, error: "Проверьте поля формы", values };

  let raw: { productId: string; qty: number }[] = [];
  try {
    raw = JSON.parse(get("items"));
  } catch {}
  raw = Array.isArray(raw) ? raw.filter((i) => i && typeof i.productId === "string").slice(0, 100) : [];
  if (raw.length === 0) return { ok: false, error: "Корзина пуста", values };

  // цены берём из базы, а не из браузера
  const products = await getProductsByIds(raw.map((i) => i.productId));
  const items: OrderItem[] = [];
  for (const r of raw) {
    const p = products.find((x) => x.id === r.productId && x.is_active);
    if (!p) return { ok: false, error: "Некоторые товары больше не продаются. Обновите корзину.", values };
    const qty = Math.max(1, Math.min(99, Math.floor(Number(r.qty) || 1)));
    items.push({ product_id: p.id, name: p.name, price: p.price, qty, image: p.images[0]?.startsWith("data:") ? null : (p.images[0] ?? null) });
  }
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0);
  const delivery = deliveryCost(subtotal);

  try {
    const number = await createOrder({
      customer_name: values.name,
      phone: values.phone,
      telegram: values.telegram,
      city: values.city,
      address: values.address,
      comment: values.comment,
      items,
      subtotal,
      delivery,
      total: subtotal + delivery,
    });
    void notifyNewOrder({
      number,
      name: values.name,
      phone: values.phone,
      telegram: values.telegram,
      city: values.city,
      address: values.address,
      comment: values.comment,
      items,
      delivery,
      total: subtotal + delivery,
    });
    return { ok: true, number, total: subtotal + delivery };
  } catch (e) {
    console.error(e);
    return { ok: false, error: "Не удалось сохранить заказ. Попробуйте ещё раз или позвоните нам.", values };
  }
}
