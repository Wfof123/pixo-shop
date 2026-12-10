"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useCart } from "@/lib/cart";
import { shop } from "@/lib/config";
import { BagIcon, CloseIcon, MenuIcon } from "./icons";

const links = [
  { href: "/", label: "Главная" },
  { href: "/#catalog", label: "Каталог" },
  { href: "/#popular", label: "Популярное" },
  { href: "/#new", label: "Новинки" },
  { href: "/#info", label: "Доставка и оплата" },
  { href: "/#contacts", label: "Контакты" },
  { href: "/cart", label: "Корзина" },
];

export function Header() {
  const { count, ready, toast } = useCart();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // eslint-disable-next-line react-hooks/set-state-in-effect -- закрываем меню при переходе
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-night/90 text-white backdrop-blur-md">
        <a
          href={shop.channel}
          target="_blank"
          rel="noreferrer"
          className="block bg-brand text-center transition hover:bg-brand-dark"
        >
          <span className="flex flex-wrap items-center justify-center gap-x-2 px-4 py-1.5 text-[13px] font-semibold text-white/85 sm:text-sm">
            Новинки и скидки — в Telegram
            <span className="font-extrabold text-white underline">{shop.channelHandle}</span>
          </span>
        </a>
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8">
          <Link href="/" className="flex items-center gap-2 text-[1.65rem] font-black uppercase tracking-tight sm:text-3xl">
            {shop.name}
            <span className="h-2.5 w-2.5 rounded-sm bg-brand" />
          </Link>
          <nav className="flex items-center gap-1 sm:gap-3">
            <Link href="/cart" aria-label="Корзина" className="relative rounded-full p-2.5 transition hover:bg-white/10">
              <BagIcon className="h-7 w-7" />
              {ready && count > 0 && (
                <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 animate-pop place-items-center rounded-full bg-brand px-1 text-xs font-extrabold text-white">
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setOpen(true)} aria-label="Открыть меню" className="rounded-full p-2.5 transition hover:bg-white/10">
              <MenuIcon className="h-8 w-8" />
            </button>
          </nav>
        </div>
      </header>

      {/* выезжающее меню */}
      <div className={`fixed inset-0 z-50 transition ${open ? "visible" : "invisible"}`} aria-hidden={!open}>
        <div onClick={() => setOpen(false)} className={`absolute inset-0 bg-black/40 transition-opacity ${open ? "opacity-100" : "opacity-0"}`} />
        <aside
          className={`absolute right-0 top-0 flex h-full w-[85%] max-w-sm flex-col bg-panel p-6 shadow-2xl transition-transform duration-300 ${open ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="mb-8 flex items-center justify-between">
            <span className="text-2xl font-extrabold text-brand">{shop.name}</span>
            <button onClick={() => setOpen(false)} aria-label="Закрыть меню" className="rounded-full p-2 hover:bg-white/10">
              <CloseIcon className="h-7 w-7" />
            </button>
          </div>
          <ul className="flex flex-col gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-xl font-extrabold transition hover:bg-brand-light hover:text-brand">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-auto rounded-3xl bg-brand-light p-5 text-sm font-semibold text-gray-200">
            <p className="text-base font-extrabold text-ink">{shop.phone}</p>
            <p className="mt-1">{shop.workHours}</p>
            <a href={shop.channel} target="_blank" rel="noreferrer" className="mt-2 inline-block font-extrabold text-brand underline">
              Новости и новинки — {shop.channelHandle}
            </a>
          </div>
        </aside>
      </div>

      {toast && (
        <div key={toast} className="fixed bottom-6 left-1/2 z-50 animate-toast rounded-full bg-night px-5 py-3 text-sm font-bold text-white shadow-xl">
          {toast}
        </div>
      )}
    </>
  );
}

