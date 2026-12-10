import Link from "next/link";
import type { Metadata } from "next";
import { payment, shop } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import { CopyButton } from "./CopyButton";

export const metadata: Metadata = { title: "Оплата заказа" };

export default async function PayPage({ searchParams }: PageProps<"/pay">) {
  const sp = await searchParams;
  const order = String(sp.order ?? "").replace(/\D/g, "");
  const total = Number(String(sp.total ?? "").replace(/\D/g, ""));

  if (!payment.enabled) {
    return (
      <div className="mx-auto max-w-xl px-5 py-16 text-center">
        <h1 className="text-3xl font-black">Оплата при получении</h1>
        <p className="mt-3 font-medium text-gray-300">Оплатить заказ онлайн нельзя — рассчитаетесь при получении.</p>
        <Link href="/" className="btn-primary mt-8">Вернуться в магазин</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-5 py-12 sm:py-16">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand">Оплата заказа</p>
      <h1 className="mt-2 text-3xl font-black sm:text-4xl">
        {order ? `Заказ № ${order}` : "Оплата заказа"}
      </h1>
      {total > 0 && <p className="mt-2 text-2xl font-extrabold">К оплате: {formatPrice(total)}</p>}

      <div className="mt-6 rounded-3xl bg-brand p-5 text-white shadow-card sm:p-6">
        <p className="text-sm font-bold text-white/80">Перевод на карту</p>
        <div className="mt-1 flex flex-wrap items-center gap-3">
          <p className="select-all text-2xl font-black tracking-wide sm:text-3xl">{payment.cardNumber}</p>
          <CopyButton value={payment.cardNumber.replace(/\s+/g, "")} />
        </div>
        <p className="mt-3 text-sm font-semibold text-white/90">Получатель: {payment.cardHolder}</p>
        {total > 0 && <p className="text-sm font-semibold text-white/90">Сумма: {formatPrice(total)}</p>}
      </div>

      <ol className="mt-6 space-y-3 text-base font-medium text-gray-200">
        <li className="flex gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-light text-sm font-black text-brand">1</span>
          Переведите сумму по номеру карты выше.
        </li>
        <li className="flex gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-light text-sm font-black text-brand">2</span>
          <span>
            Пришлите чек в Telegram{" "}
            <a className="font-bold text-brand underline" href={shop.telegram} target="_blank" rel="noreferrer">
              {shop.telegramHandle}
            </a>
            .
          </span>
        </li>
        <li className="flex gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-light text-sm font-black text-brand">3</span>
          Мы подтвердим оплату и отправим заказ.
        </li>
      </ol>

      <p className="mt-6 text-sm font-medium text-gray-400">{payment.note}</p>
      <p className="mt-1 text-sm font-medium text-gray-400">
        Если что-то пошло не так — напишите на почту{" "}
        <a className="font-bold text-brand underline" href={`mailto:${shop.email}`}>{shop.email}</a>{" "}
        или в Telegram{" "}
        <a className="font-bold text-brand underline" href={shop.telegram} target="_blank" rel="noreferrer">{shop.telegramHandle}</a>.
      </p>
      <p className="mt-1 text-sm font-medium text-gray-400">
        Вопросы по доставке — <a className="font-bold text-ink" href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}>{shop.phone}</a>
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="btn-primary">Вернуться в магазин</Link>
        {order && <Link href={`/checkout/success?order=${order}${total ? `&total=${total}` : ""}`} className="btn-secondary">К заказу</Link>}
      </div>
    </div>
  );
}

