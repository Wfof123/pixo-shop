import { Catalog } from "@/components/Catalog";
import { InfoBlocks } from "@/components/Footer";
import { Hero, Marquee } from "@/components/Hero";
import { Process } from "@/components/Process";
import { ProductRow } from "@/components/ProductRow";
import { listCategories, listProducts } from "@/lib/store";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [products, categories] = await Promise.all([listProducts(), listCategories()]);
  const popular = products.filter((p) => p.is_popular).sort((a, b) => b.popularity - a.popularity);
  const fresh = products.filter((p) => p.is_new);
  const featured = products.find((p) => p.images.length > 0) ?? products[0] ?? null;

  return (
    <>
      <Hero featured={featured} />
      <Marquee />
      <div className="mt-12 sm:mt-16">
        <Catalog products={products} categories={categories} />
      </div>
      <ProductRow id="popular" title="Популярное" subtitle="То, что покупают чаще всего" products={popular} />
      <ProductRow id="new" title="Новинки" subtitle="Последние поступления" products={fresh} />
      <Process />
      <InfoBlocks />
    </>
  );
}
