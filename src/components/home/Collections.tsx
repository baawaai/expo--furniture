import Image from "next/image";
import Link from "next/link";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { categories } from "@/data/products";

export function Collections() {
  return (
    <section id="collections" className="scroll-mt-24 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Collections"
            title="Rooms imagined as complete stories"
            description="From statement sofas to finishing touches — each collection is designed in-house and built in our Lahore workshop with responsibly sourced timber and premium textiles."
            align="center"
          />
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, i) => (
            <FadeIn key={cat.slug} delay={i * 0.06}>
              <Link
                href={`/collections/${cat.slug}`}
                className="group relative block aspect-[4/5] overflow-hidden rounded-sm bg-linen"
              >
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/25 to-transparent transition group-hover:from-espresso/90" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-gold">
                    Collection
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-cream md:text-[1.75rem]">
                    {cat.name}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-sand/90 opacity-0 transition group-hover:opacity-100">
                    {cat.description}
                  </p>
                  <span className="mt-4 inline-block text-sm font-medium text-cream underline-offset-4 group-hover:underline">
                    View pieces →
                  </span>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}