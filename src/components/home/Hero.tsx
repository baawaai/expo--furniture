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

      <div className="absolute inset-x-0 top-[4.75rem] z-10 border-b border-gold/30 bg-espresso/70 py-2.5 text-center text-xs font-medium tracking-wide text-cream backdrop-blur-sm md:text-sm">
        <span className="text-gold">Live at PLFE 2026</span>
        <span className="mx-2 hidden text-sand/50 sm:inline">|</span>
        <span className="block sm:inline">{siteConfig.expo.dates}</span>
        <span className="mx-2 hidden text-sand/50 sm:inline">·</span>
        <span className="block sm:inline">{siteConfig.expo.venue}</span>
        <Link
          href="/#contact"
          className="ml-0 mt-1 block text-gold underline-offset-2 hover:underline sm:ml-3 sm:mt-0 sm:inline"
        >
          Book a showroom visit →
        </Link>
      </div>

      <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-5 pb-20 pt-40 md:px-8 md:pb-28 lg:justify-center lg:pb-24 lg:pt-36">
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