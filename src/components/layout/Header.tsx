"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { siteConfig, whatsappInquiryLink } from "@/lib/site";

const navLinks = [
  { href: "/#collections", label: "Collections" },
  { href: "/products", label: "Shop" },
  { href: "/#about", label: "About" },
  { href: "/#services", label: "Services" },
  { href: "/#reviews", label: "Reviews" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isCollectionHero = pathname.startsWith("/collections/");
  const overImageHero = isHome || isCollectionHero;
  const useLightNav = overImageHero && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        useLightNav
          ? "border-b border-white/10 bg-espresso/40 backdrop-blur-md"
          : "border-b border-sand/40 bg-cream/95 shadow-sm backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 md:px-8 lg:py-5">
        <Link href="/" className="group flex flex-col">
          <span
            className={`font-display text-2xl font-medium tracking-wide md:text-[1.65rem] ${
              useLightNav ? "text-cream" : "text-espresso"
            }`}
          >
            Regalia
          </span>
          <span
            className={`text-[0.65rem] font-medium uppercase tracking-[0.35em] transition-colors ${
              useLightNav
                ? "text-sand/80 group-hover:text-gold"
                : "text-walnut/70 group-hover:text-gold"
            }`}
          >
            Home Furnishings
          </span>
        </Link>

        <nav
          className="hidden items-center gap-8 lg:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm font-medium transition-colors ${
                useLightNav
                  ? "text-sand/95 hover:text-cream"
                  : "text-walnut/90 hover:text-espresso"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={siteConfig.phoneHref}
            className={`text-sm font-medium transition-colors ${
              useLightNav ? "text-sand/95 hover:text-cream" : "text-walnut hover:text-espresso"
            }`}
          >
            {siteConfig.phone}
          </a>
          <a
            href={whatsappInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-full px-5 py-2.5 text-sm font-medium transition ${
              useLightNav
                ? "bg-cream text-espresso hover:bg-warm-white"
                : "bg-espresso text-cream hover:bg-walnut"
            }`}
          >
            WhatsApp Inquiry
          </a>
        </div>

        <button
          type="button"
          className={`relative z-50 flex h-11 w-11 items-center justify-center rounded-full border lg:hidden ${
            useLightNav
              ? "border-white/25 bg-espresso/50"
              : "border-sand/60 bg-warm-white/80"
          }`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          <span className="sr-only">Menu</span>
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-0.5 transition-transform ${
                useLightNav ? "bg-cream" : "bg-espresso"
              } ${open ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 transition-opacity ${
                useLightNav ? "bg-cream" : "bg-espresso"
              } ${open ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 transition-transform ${
                useLightNav ? "bg-cream" : "bg-espresso"
              } ${open ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </div>
        </button>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-espresso/40 backdrop-blur-sm transition-opacity lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={() => setOpen(false)}
        aria-hidden={!open}
      />

      <nav
        className={`fixed right-0 top-0 z-40 flex h-full w-[min(100%,320px)] flex-col bg-cream px-6 pb-8 pt-24 shadow-2xl transition-transform duration-500 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Mobile navigation"
      >
        <MobileNavLinks links={navLinks} onNavigate={() => setOpen(false)} />
        <div className="mt-auto space-y-4 border-t border-sand/50 pt-6">
          <a href={siteConfig.phoneHref} className="block text-sm text-walnut">
            {siteConfig.phone}
          </a>
          <a
            href={whatsappInquiryLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="block rounded-full bg-espresso px-5 py-3 text-center text-sm font-medium text-cream"
          >
            WhatsApp Inquiry
          </a>
        </div>
      </nav>
    </header>
  );
}

function MobileNavLinks({
  links,
  onNavigate,
}: {
  links: typeof navLinks;
  onNavigate: () => void;
}) {
  return (
    <ul className="flex flex-col gap-1">
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            onClick={onNavigate}
            className="block rounded-lg px-2 py-3 font-display text-2xl text-espresso hover:bg-linen/80"
          >
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}