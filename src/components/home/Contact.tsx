import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/home/ContactForm";
import { siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 bg-linen py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <SectionHeading
              eyebrow="Contact"
              title="Visit our expo showroom or book a private consultation"
              description="Walk in during PLFE 2026 or schedule a one-on-one session with our design team. We respond within hours on WhatsApp."
            />
            <dl className="mt-8 space-y-6 text-sm md:text-base">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gold-muted">
                  Showroom
                </dt>
                <dd className="mt-1 text-walnut">{siteConfig.address}</dd>
                <dd className="text-walnut">{siteConfig.city}</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gold-muted">
                  Hours (Expo)
                </dt>
                <dd className="mt-1 text-walnut">11–13 December 2026 · 1:00 PM – 10:00 PM</dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gold-muted">
                  Direct line
                </dt>
                <dd>
                  <a href={siteConfig.phoneHref} className="text-espresso hover:underline">
                    {siteConfig.phone}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-wider text-gold-muted">
                  Email
                </dt>
                <dd>
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="text-espresso hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                </dd>
              </div>
            </dl>
          </FadeIn>

          <FadeIn delay={0.1}>
            <ContactForm />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}