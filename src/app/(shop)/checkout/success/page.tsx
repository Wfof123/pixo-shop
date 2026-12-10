import Link from "next/link";
import type { Metadata } from "next";
import { CheckIcon } from "@/components/icons";
import { shop, payment } from "@/lib/config";
import { formatPrice } from "@/lib/format";

export const metadata: Metadata = { title: "Заказ оформлен" };

export default async function SuccessPage({ searchParams }: PageProps<"/checkout/success">) {
  const sp = await searchParams;
  const order = String(sp.order ?? "").replace(/\D/g, "");
  const total = Number(String(sp.total ?? "").replace(/\D/g, ""));
  return (
    <div className="mx-auto max-w-xl px-5 py-16 text-center sm:py-24">
      <div className="mx-auto grid h-24 w-24 animate-pop place-items-center rounded-full bg-brand text-white shadow-card">
        <CheckIcon className="h-12 w-12" />
      </div>
      <h1 className="mt-6 text-3xl font-black sm:text-4xl">Спасибо за заказ!</h1>
      {order && <p className="mt-3 text-xl font-extrabold text-brand">Заказ № {order} принят</p>}
      {total > 0 && (
        <p className="mt-1 font-bold text-gray-300">
          {payment.enabled ? "Сумма к оплате" : "Сумма к оплате при получении"}: {formatPrice(total)}
        </p>
      )}
      <p className="mt-4 font-medium text-gray-300">
        Мы свяжемся с вами в ближайшее время, чтобы подтвердить заказ и согласовать доставку. Если есть вопросы — звоните: <a className="font-bold text-ink" href={`tel:${shop.phone.replace(/[^\d+]/g, "")}`}>{shop.phone}</a>
      </p>

      {payment.enabled ? (
        <>
          <div className="mt-8 rounded-3xl border-2 border-brand-sky bg-brand-light p-5 text-left">
            <p className="text-lg font-black">Оплата переводом на карту</p>
            <p className="mt-2 text-sm font-medium text-gray-200">{payment.note}</p>
            <p className="mt-2 text-sm font-bold">
              Чек — в Telegram{" "}
              <a className="text-brand underline" href={shop.telegram} target="_blank" rel="noreferrer">{shop.telegramHandle}</a>
            </p>
            <p className="mt-1 text-sm font-medium text-gray-300">
              Если что-то пошло не так — напишите на{" "}
              <a className="font-bold text-brand underline" href={`mailto:${shop.email}`}>{shop.email}</a>{" "}
              или в Telegram{" "}
              <a className="font-bold text-brand underline" href={shop.telegram} target="_blank" rel="noreferrer">{shop.telegramHandle}</a>.
            </p>
          </div>
          <div className="mt-6 grid gap-3">
            <Link
              href={`/pay${order ? `?order=${order}${total ? `&total=${total}` : ""}` : ""}`}
              className="btn-primary py-4 text-lg"
            >
              Оплатить {total > 0 ? formatPrice(total) : "заказ"}
            </Link>
            <Link href="/" className="text-sm font-bold text-gray-400 hover:text-ink">Вернуться в магазин</Link>
          </div>
        </>
      ) : (
        <Link href="/" className="btn-primary mt-8">Вернуться в магазин</Link>
      )}
    </div>
  );
}

