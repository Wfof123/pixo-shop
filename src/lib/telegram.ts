import "server-only";
import { formatPrice } from "./format";
import type { OrderItem } from "./types";

const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

/** Уведомления работают, только если заданы TELEGRAM_BOT_TOKEN и TELEGRAM_CHAT_ID. */
export const telegramConfigured = Boolean(token && chatId);

type Notification = {
  number: number;
  name: string;
  phone: string;
  telegram: string;
  city: string;
  address: string;
  comment: string;
  items: OrderItem[];
  delivery: number;
  total: number;
};

export async function notifyNewOrder(order: Notification): Promise<void> {
  if (!token || !chatId) return;

  const lines = [
    `🆕 Новый заказ № ${order.number}`,
    "",
    `👤 ${order.name}`,
    `📞 ${order.phone}`,
    order.telegram ? `✈️ @${order.telegram}` : "",
    `📍 ${order.city}, ${order.address}`,
    order.comment ? `💬 ${order.comment}` : "",
    "",
    ...order.items.map((i) => `• ${i.name} × ${i.qty} — ${formatPrice(i.price * i.qty)}`),
    "",
    `Доставка: ${order.delivery ? formatPrice(order.delivery) : "бесплатно"}`,
    `Итого: ${formatPrice(order.total)}`,
  ].filter((line) => line !== "");

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: lines.join("\n"),
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch (e) {
    // заказ уже сохранён — сбой уведомления не должен его ломать
    console.error("telegram notify:", e);
  }
}
