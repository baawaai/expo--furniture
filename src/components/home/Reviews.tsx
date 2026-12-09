import { FadeIn } from "@/components/animations/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { reviews } from "@/data/reviews";

export function Reviews() {
  return (
    <section id="reviews" className="scroll-mt-24 bg-cream py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <FadeIn>
          <SectionHeading
            eyebrow="Client Stories"
            title="Trusted by families and brands nationwide"
            description="Real projects from Lahore, Faisalabad, and hospitality partners who chose Regalia for lasting quality."
            align="center"
          />
        </FadeIn>

        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review, i) => (
            <FadeIn key={review.id} delay={i * 0.06}>
              <blockquote className="flex h-full flex-col rounded-sm border border-sand/60 bg-warm-white p-8 shadow-sm shadow-espresso/5">
                <div className="flex gap-0.5 text-gold" aria-label={`${review.rating} stars`}>
                  {Array.from({ length: review.rating }).map((_, j) => (
                    <Star key={j} />
                  ))}
                </div>
                <p className="mt-5 flex-1 font-display text-xl font-light leading-snug text-espresso md:text-2xl">
                  &ldquo;{review.text}&rdquo;
                </p>
                <footer className="mt-6 border-t border-sand/50 pt-6">
                  <p className="font-medium text-espresso">{review.name}</p>
                  <p className="text-sm text-walnut/75">
                    {review.location} · {review.project}
                  </p>
                </footer>
              </blockquote>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

function Star() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 20 20"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden
    >
      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
    </svg>
  );
}