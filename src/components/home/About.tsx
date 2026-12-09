import Image from "next/image";
import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { siteConfig } from "@/lib/site";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 bg-linen/60 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm">
              <Image
                src="https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=1200&q=80"
                alt="Artisan finishing a wooden furniture frame in workshop"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <SectionHeading
              eyebrow="About Regalia"
              title="Where heritage craft meets contemporary design"
              description="Founded in Lahore in 1998, Regalia began as a small woodworking atelier serving architects and interior designers. Today we partner with homeowners, boutique hotels, and corporate fit-out teams — always with the same promise: honest materials, precise joinery, and service that respects your timeline."
            />
            <ul className="mt-8 space-y-4 text-sm leading-relaxed text-walnut/90 md:text-base">
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                In-house design studio with 3D visualisation for every commission
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Kiln-dried hardwood frames with traditional and modern upholstery techniques
              </li>
              <li className="flex gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                Showroom appointments at {siteConfig.expo.venue} during PLFE 2026
              </li>
            </ul>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}