import Link from "next/link";
import { shop } from "@/lib/config";

export function Hero() {
  return (
    <section className="mx-auto max-w-7xl px-4 pt-5 sm:px-8 sm:pt-8">
      <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-[radial-gradient(120%_120%_at_15%_0%,#1d2430_0%,#0c1016_55%,#080a0e_100%)] px-6 py-10 sm:px-12 sm:py-16">
        <div className="pointer-events-none absolute -right-24 -top-28 h-72 w-72 rounded-full bg-brand/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#ff2e4d]/10 blur-3xl" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr]">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-brand/40 bg-brand/10 px-4 py-1.5 text-sm font-bold text-brand">
              <span className="h-1.5 w-1.5 rounded-full bg-brand" />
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
                <dt className="text-gray-500">В рамке</dt>
                <dd className="font-extrabold text-white">30 × 20 см</dd>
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

          <div className="relative mx-auto w-full max-w-sm">
            <div className="rotate-[-4deg] rounded-2xl border border-white/15 bg-[#0b0e13] p-3 shadow-[0_30px_60px_-30px_rgb(0_0_0/1)]">
              <div className="relative overflow-hidden rounded-xl border-2 border-white/10 bg-[linear-gradient(160deg,#20262f_0%,#11151c_60%,#0a0d12_100%)] p-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#ff2e4d] px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-white">
                    Covert
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Factory New</span>
                </div>
                <div className="relative mt-6 h-28">
                  <div className="absolute inset-x-2 top-1/2 h-1.5 -translate-y-1/2 rotate-[-12deg] rounded-full bg-[linear-gradient(90deg,#6b7480_0%,#e8edf4_45%,#8a94a1_100%)]" />
                  <div className="absolute left-3 top-1/2 h-6 w-16 -translate-y-1/2 rotate-[-12deg] rounded-l-md bg-[#2a3140]" />
                  <div className="absolute right-6 top-1/2 h-4 w-20 -translate-y-1/2 rotate-[-12deg] rounded-sm bg-[#ff2e4d]/70 blur-[1px]" />
                </div>
                <p className="mt-4 text-lg font-black uppercase leading-tight text-white">Skeleton Knife</p>
                <p className="text-sm font-bold uppercase tracking-widest text-brand">Slaughter</p>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs font-bold text-gray-500">
                  <span>в рамке</span>
                  <span className="text-white">{shop.currency} — по каталогу</span>
                </div>
              </div>
            </div>
            <div className="pointer-events-none absolute -bottom-4 -right-3 rotate-[6deg] rounded-xl border border-white/10 bg-panel px-3 py-2 text-xs font-extrabold text-gray-300 shadow-card">
              Ручная покраска
            </div>
          </div>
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
