import Image from "next/image";
import Link from "next/link";
import { siteConfig, whatsappInquiryLink } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-espresso">
      <Image
        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1920&q=85"
        alt="Luxury living room with designer sofa and warm natural light"
        fill
        priority
        className="object-cover object-center opacity-75"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-espresso/90 via-espresso/55 to-espresso/25" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-espresso/30" />

      <div
        className="relative z-20 px-5 md:px-8"
        style={{
          paddingTop:
            "calc(var(--site-header-height) + var(--site-header-gap))",
        }}
      >
        <div className="mx-auto max-w-7xl border border-gold/30 bg-espresso/75 px-4 py-3 backdrop-blur-sm md:px-6 md:py-3.5">
          <div className="flex flex-col items-center justify-center gap-2 text-center text-xs font-medium tracking-wide text-cream sm:flex-row sm:flex-wrap sm:gap-x-4 sm:gap-y-2 md:text-sm">
            <span className="text-gold">Live at PLFE 2026</span>
            <span
              className="hidden h-3.5 w-px shrink-0 bg-sand/40 sm:block"
              aria-hidden
            />
            <span>{siteConfig.expo.dates}</span>
            <span
              className="hidden h-3.5 w-px shrink-0 bg-sand/40 sm:block"
              aria-hidden
            />
            <span>{siteConfig.expo.venue}</span>
            <span
              className="hidden h-3.5 w-px shrink-0 bg-sand/40 md:block"
              aria-hidden
            />
            <Link
              href="/#contact"
              className="text-gold underline-offset-4 transition hover:underline"
            >
              Book a showroom visit →
            </Link>
          </div>
        </div>
      </div>

      <div className="relative mx-auto flex min-h-[calc(100svh-var(--site-header-height)-8rem)] max-w-7xl flex-col justify-end px-5 pb-20 pt-8 md:px-8 md:pb-28 lg:justify-center lg:pb-24 lg:pt-12">
        <div className="max-w-2xl lg:max-w-3xl">
          <p className="animate-fade-up mb-4 text-xs font-medium uppercase tracking-[0.3em] text-gold">
            {siteConfig.tagline}
          </p>
          <h1 className="animate-fade-up animate-delay-100 font-display text-[2.75rem] font-light leading-[1.08] tracking-tight text-warm-white md:text-6xl lg:text-7xl">
            Furniture crafted for
            <span className="mt-1 block italic text-sand">generations of living</span>
          </h1>
          <p className="animate-fade-up animate-delay-200 mt-6 max-w-xl text-base leading-relaxed text-sand/95 md:text-lg">
            Discover bespoke sofas, dining suites, and curated décor — now showcasing
            at Pakistan Lifestyle Furniture Expo, Lahore. Experience materials you can
            feel and craftsmanship you can trust.
          </p>
          <div className="animate-fade-up animate-delay-300 mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="/#collections"
              className="inline-flex items-center justify-center rounded-full bg-cream px-8 py-3.5 text-sm font-semibold text-espresso transition hover:bg-warm-white"
            >
              Explore Collections
            </Link>
            <a
              href={whatsappInquiryLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-sand/50 px-8 py-3.5 text-sm font-medium text-cream transition hover:border-cream hover:bg-cream/10"
            >
              WhatsApp Our Concierge
            </a>
          </div>
        </div>

        <div className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-sand/25 pt-8 lg:absolute lg:bottom-12 lg:right-8 lg:mt-0 lg:border-t-0 lg:pt-0">
          <Stat value="25+" label="Years of craft" />
          <Stat value="2,400+" label="Homes furnished" />
          <Stat value="6" label="Signature collections" />
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-display text-2xl text-cream md:text-3xl">{value}</p>
      <p className="mt-1 text-[0.65rem] uppercase tracking-wider text-sand/80 md:text-xs">
        {label}
      </p>
    </div>
  );
}