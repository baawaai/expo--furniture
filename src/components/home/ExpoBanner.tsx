import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function ExpoBanner() {
  return (
    <div className="border-b border-gold/30 bg-espresso pb-2.5 pt-[4.75rem] text-center text-xs font-medium tracking-wide text-cream md:text-sm">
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
  );
}