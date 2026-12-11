/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { shop } from "@/lib/config";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";
import { Snow } from "./Snow";
import { SnowIcon } from "./icons";

export function Hero({ featured }: { featured: Product | null }) {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-8 sm:pt-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(120%_120%_at_15%_0%,#1d2430_0%,#0c1016_55%,#080a0e_100%)] px-6 py-10 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#ff2e4d]/10 blur-3xl" />
        <Snow />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.1fr_0.9fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
              <SnowIcon className="h-4 w-4" />
              Коллекционные скины в рамках
            </span>
            <h1 className="mt-5 text-[2.2rem] font-black uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Скины CS<br />
              <span className="text-brand">в рамках</span>
            </h1>
            <p className="mt-5 max-w-md text-base font-medium text-gray-300 sm:text-lg">
              Ножи, перчатки и винтовки из CS — напечатанные на 3D-принтере, окрашенные вручную и
              закреплённые в рамке. Коллекционный декор, а не оружие.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="#catalog" className="btn-primary">Смотреть каталог</Link>
              <Link href="#popular" className="btn border-2 border-white/15 text-white hover:bg-white/5">Хиты продаж</Link>
            </div>
            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <div>
                <dt className="text-gray-500">Размер рамки</dt>
                <dd className="font-extrabold text-white">A4 · 21 × 29,7 см</dd>
              </div>
              <div>
                <dt className="text-gray-500">Печать</dt>
                <dd className="font-extrabold text-white">3D, ручная покраска</dd>
              </div>
              <div>
                <dt className="text-gray-500">Доставка</dt>
                <dd className="font-extrabold text-white">по России</dd>
              </div>
            </dl>
          </div>

          {featured ? (
            <Link
              href={`/product/${featured.slug}`}
              className="group relative mx-auto block w-full max-w-[340px]"
            >
              <div className="rounded-2xl bg-[#07090d] p-2.5 ring-1 ring-white/10 shadow-[0_40px_80px_-40px_rgb(0_0_0/1)] transition duration-300 group-hover:ring-brand/50">
                <div className="overflow-hidden rounded-xl bg-[#0b0e13]">
                  {featured.images[0] ? (
                    <img
                      src={featured.images[0]}
                      alt={featured.name}
                      className="aspect-[4/5] w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="grid aspect-[4/5] place-items-center text-sm font-bold text-gray-500">Нет фото</div>
                  )}
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-panel px-4 py-3">
                <div className="min-w-0">
                  <p className="truncate text-sm font-black uppercase tracking-tight text-white">{featured.name}</p>
                  <p className="text-xs font-bold text-gray-500">В рамке A4 · 21 × 29,7 см</p>
                </div>
                <span className="shrink-0 text-base font-black text-brand">{formatPrice(featured.price)}</span>
              </div>
            </Link>
          ) : (
            <div className="mx-auto flex aspect-[4/5] w-full max-w-[340px] items-center justify-center rounded-2xl border border-white/10 bg-panel text-sm font-bold text-gray-500">
              Скоро здесь появится работа
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Marquee() {
  const text = `Бесплатная доставка при заказе от ${shop.freeDeliveryFrom.toLocaleString("ru-RU")} ₽`;
  const items = Array.from({ length: 8 }, (_, i) => (
    <span key={i} className="flex items-center gap-6 pr-6">
      {text}
      <span className="h-2 w-2 rounded-full bg-brand" />
    </span>
  ));
  return (
    <div className="mt-8 overflow-hidden border-y border-white/10 bg-panel py-4 text-white sm:py-5">
      <div className="flex w-max animate-marquee whitespace-nowrap text-xl font-extrabold uppercase tracking-wide sm:text-2xl">
        {items}
        {items}
      </div>
    </div>
  );
}
