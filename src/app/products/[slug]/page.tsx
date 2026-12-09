import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InquiryButtons } from "@/components/product/InquiryButtons";
import { ProductCard } from "@/components/product/ProductCard";
import {
  getCategoryBySlug,
  getProductBySlug,
  products,
} from "@/data/products";
import { formatPrice, siteConfig } from "@/lib/site";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };

  return {
    title: product.name,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const category = getCategoryBySlug(product.category);
  const related = products
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  return (
    <div className="bg-cream">
      <div className="mx-auto max-w-7xl px-5 pt-28 pb-16 md:px-8 md:pt-32">
        <nav className="text-sm text-walnut/80" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-espresso">
            Home
          </Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-espresso">
            Shop
          </Link>
          {category ? (
            <>
              <span className="mx-2">/</span>
              <Link
                href={`/collections/${category.slug}`}
                className="hover:text-espresso"
              >
                {category.name}
              </Link>
            </>
          ) : null}
        </nav>

        <div className="mt-8 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-linen">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              {product.badge ? (
                <span className="absolute left-4 top-4 rounded-full bg-cream/95 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-espresso">
                  {product.badge}
                </span>
              ) : null}
            </div>
            {product.gallery.length > 1 ? (
              <div className="mt-4 grid grid-cols-3 gap-3">
                {product.gallery.slice(0, 3).map((src) => (
                  <div
                    key={src}
                    className="relative aspect-square overflow-hidden rounded-sm bg-linen"
                  >
                    <Image
                      src={src}
                      alt=""
                      fill
                      className="object-cover"
                      sizes="150px"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-muted">
              {category?.name ?? product.category}
            </p>
            <h1 className="mt-2 font-display text-4xl font-light text-espresso md:text-5xl">
              {product.name}
            </h1>
            <p className="mt-4 text-2xl font-medium text-espresso">
              {formatPrice(product.price)}
            </p>
            <p className="mt-6 text-base leading-relaxed text-walnut/90">
              {product.description}
            </p>

            <dl className="mt-8 space-y-4 border-y border-sand/60 py-8 text-sm">
              <DetailRow label="Materials" value={product.materials.join(", ")} />
              <DetailRow label="Dimensions" value={product.dimensions} />
              <DetailRow label="Lead time" value={product.leadTime} />
            </dl>

            <p className="mt-8 rounded-sm bg-linen/80 px-4 py-3 text-sm text-walnut">
              Complimentary fabric swatches and wood samples available at our PLFE
              stand. Trade and interior designer accounts welcome.
            </p>

            <div className="mt-8">
              <InquiryButtons
                productName={product.name}
                productSlug={product.slug}
              />
            </div>

            <p className="mt-6 text-xs text-walnut/70">
              Showroom preview at {siteConfig.expo.venue} — {siteConfig.expo.dates}
            </p>
          </div>
        </div>

        {related.length > 0 ? (
          <section className="mt-20 border-t border-sand/50 pt-16">
            <h2 className="font-display text-3xl text-espresso">You may also like</h2>
            <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.slug} product={p} />
              ))}
            </div>
          </section>
        ) : null}
      </div>
    </div>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 sm:grid-cols-[140px_1fr]">
      <dt className="font-medium text-espresso">{label}</dt>
      <dd className="text-walnut/85">{value}</dd>
    </div>
  );
}
