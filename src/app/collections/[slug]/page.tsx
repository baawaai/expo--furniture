import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductCard } from "@/components/product/ProductCard";
import {
  categories,
  getCategoryBySlug,
  getProductsByCategory,
  type CategorySlug,
} from "@/data/products";
import { siteConfig } from "@/lib/site";

interface CollectionPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: CollectionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) return { title: "Collection Not Found" };

  return {
    title: category.name,
    description: category.description,
    openGraph: {
      title: `${category.name} | ${siteConfig.name}`,
      description: category.description,
      images: [{ url: category.image }],
    },
  };
}

export default async function CollectionPage({ params }: CollectionPageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const items = getProductsByCategory(category.slug as CategorySlug);

  return (
    <div className="bg-cream">
      <div className="relative min-h-[min(50vh,520px)] overflow-hidden bg-espresso">
        <Image
          src={category.image}
          alt={category.name}
          fill
          priority
          className="object-cover opacity-85"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/45 to-espresso/35" />
        <div className="relative mx-auto flex min-h-[min(50vh,520px)] max-w-7xl flex-col justify-end px-5 pb-12 pt-28 md:px-8 md:pb-16 md:pt-32">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">
            Collection
          </p>
          <h1 className="mt-2 font-display text-4xl font-light text-cream md:text-6xl">
            {category.name}
          </h1>
          <p className="mt-4 max-w-xl text-base text-sand/95 md:text-lg">
            {category.description}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        {items.length > 0 ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-walnut">No products listed yet in this collection.</p>
        )}

        <div className="mt-16 text-center">
          <Link
            href="/products"
            className="text-sm font-semibold text-espresso underline-offset-4 hover:underline"
          >
            View full catalogue →
          </Link>
        </div>
      </div>
    </div>
  );
}