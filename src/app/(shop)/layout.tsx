import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TelegramFab } from "@/components/TelegramFab";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <TelegramFab />
    </>
  );
}
