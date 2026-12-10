import Link from "next/link";
import { productBadge } from "@/lib/format";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "./AddToCartButton";
import { Badge } from "./Badge";
import { Price } from "./Price";
import { ProductImage } from "./ProductImage";

export function ProductCard({ product }: { product: Product }) {
  const badge = productBadge(product);
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-white/10 bg-card transition duration-300 hover:-translate-y-1 hover:border-brand/60 hover:shadow-[0_30px_50px_-30px_rgb(255_106_0/0.35)]">
      <Link href={`/product/${product.slug}`} className="flex flex-1 flex-col">
        <div className="relative aspect-[4/4.2] w-full bg-[#0a0d12] p-2 sm:p-4">
          <ProductImage src={product.images[0]} alt={product.name} className="h-full w-full transition duration-300 group-hover:scale-105" />
          {badge && <Badge className="absolute right-2 top-2 sm:right-3 sm:top-3">{badge}</Badge>}
        </div>
        <div className="flex flex-1 flex-col gap-2 px-4 pb-3 pt-3 sm:px-5">
          <h3 className="line-clamp-3 text-[15px] font-extrabold uppercase leading-snug tracking-tight text-ink sm:text-base">{product.name}</h3>
          <div className="mt-auto">
            <Price price={product.price} old={product.old_price} />
          </div>
        </div>
      </Link>
      <div className="px-3 pb-4 sm:px-4 sm:pb-4">
        <AddToCartButton product={product} className="w-full !px-3 !py-2.5 text-sm sm:text-base" />
      </div>
    </article>
  );
}
