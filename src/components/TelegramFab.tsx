import { shop } from "@/lib/config";
import { SendIcon } from "./icons";

export function TelegramFab() {
  return (
    <a
      href={shop.telegram}
      target="_blank"
      rel="noreferrer"
      aria-label="Написать в Telegram"
      className="group fixed bottom-20 right-4 z-30 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-3 font-extrabold text-white shadow-[0_16px_30px_-12px_rgb(255_106_0/0.9)] transition hover:bg-brand-dark hover:scale-[1.03] sm:bottom-24 sm:right-6"
    >
      <SendIcon className="h-5 w-5" />
      <span className="hidden text-sm sm:inline">Написать</span>
    </a>
  );
}
