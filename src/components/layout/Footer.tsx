import Link from "next/link";
import { categories } from "@/data/products";
import { siteConfig } from "@/lib/site";

const COPYRIGHT_YEAR = 2026;

export function Footer() {
  const year = COPYRIGHT_YEAR;

  return (
    <footer className="border-t border-sand/50 bg-espresso text-cream">
      <div className="mx-auto max-w-7xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <p className="font-display text-3xl font-light">Regalia</p>
            <p className="mt-1 text-xs uppercase tracking-[0.3em] text-sand/80">
              Home Furnishings
            </p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-sand/90">
              Luxury furniture atelier serving discerning homeowners, architects,
              and hospitality brands across Pakistan since {siteConfig.established}.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Collections
            </p>
            <ul className="mt-4 space-y-2">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/collections/${cat.slug}`}
                    className="text-sm text-sand/90 transition hover:text-cream"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Visit
            </p>
            <ul className="mt-4 space-y-2 text-sm text-sand/90">
              <li>{siteConfig.address}</li>
              <li>{siteConfig.city}</li>
              <li>
                <a href={siteConfig.phoneHref} className="hover:text-cream">
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-cream"
                >
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Expo 2026
            </p>
            <p className="mt-4 text-sm leading-relaxed text-sand/90">
              Meet us at{" "}
              <a
                href={siteConfig.expo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold underline-offset-2 hover:underline"
              >
                {siteConfig.expo.name}
              </a>
              <br />
              {siteConfig.expo.dates}
              <br />
              {siteConfig.expo.venue}
            </p>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-walnut/50 pt-8 text-center text-xs text-sand/70 md:flex-row md:text-left">
          <p>© {year} Regalia Home Furnishings. All rights reserved.</p>
          <p>
            <a
              href={siteConfig.baawaai.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sand/80 transition hover:text-gold"
            >
              {siteConfig.baawaai.label}
            </a>
            {" · "}
            Websites, E-commerce &amp; Custom Software Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}