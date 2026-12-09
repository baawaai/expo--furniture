import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { ProductCard } from "@/components/product/ProductCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getFeaturedProducts } from "@/data/products";

export function FeaturedProducts() {
  const featured = getFeaturedProducts();

  return (
    <section className="bg-warm-white py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeIn>
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading
              eyebrow="Curated Selection"
              title="Pieces defining this season"
              description="Handpicked for the expo — visit our stand to experience fabrics, finishes, and proportions in person."
            />
            <Link
              href="/products"
              className="shrink-0 text-sm font-semibold text-espresso underline-offset-4 hover:underline"
            >
              View all products →
            </Link>
          </div>
        </FadeIn>

        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((product, i) => (
            <FadeIn key={product.slug} delay={i * 0.05}>
              <ProductCard product={product} />
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}