import Image from "next/image";
import Link from "next/link";
import type { Product } from "@/data/products";
import { formatPrice } from "@/lib/site";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/5] overflow-hidden rounded-sm bg-linen"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition duration-700 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-[0.65rem] font-semibold uppercase tracking-wider text-espresso">
            {product.badge}
          </span>
        ) : null}
      </Link>
      <div className="mt-4 flex flex-1 flex-col">
        <p className="text-xs uppercase tracking-wider text-gold-muted">
          {product.category.replace(/-/g, " ")}
        </p>
        <h3 className="mt-1 font-display text-xl text-espresso">
          <Link
            href={`/products/${product.slug}`}
            className="transition hover:text-walnut"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-walnut/75">
          {product.shortDescription}
        </p>
        <p className="mt-auto pt-4 font-medium text-espresso">
          {formatPrice(product.price)}
        </p>
      </div>
    </article>
  );
}