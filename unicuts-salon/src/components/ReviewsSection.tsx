import { DEMO_REVIEWS } from "@/data/salonData";
import { StarIcon } from "./Icons";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

export default function ReviewsSection() {
  return (
    <section
      id="reviews"
      className="theme-light bg-cream py-24 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <SectionHeading
            theme="light"
            eyebrow="Customer Reviews"
            title="Guest Testimonials"
            description="Demonstration placeholder testimonials shown below while we collect verified Unicuts Salon guest feedback."
          />
        </ScrollReveal>

        {/* Clear Demonstration Notice */}
        <ScrollReveal delayMs={70}>
          <div className="mx-auto mt-8 flex w-fit items-center gap-2 rounded-full border border-gold-dark/30 bg-cream-soft px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-dark">
            <span>Demonstration Content — Sample Reviews Only</span>
          </div>
        </ScrollReveal>

        {/* Testimonial Cards */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
          {DEMO_REVIEWS.map((review, index) => (
            <ScrollReveal key={review.id} delayMs={index * 75}>
              <article className="elevation-soft flex h-full flex-col justify-between rounded-2xl border border-cream-border bg-white p-8 hover:border-gold-dark/45 hover:shadow-[var(--shadow-card)]">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <div
                      className="flex items-center gap-1 text-gold-dark"
                      aria-label={`${review.rating} out of 5 stars (sample)`}
                    >
                      {Array.from({ length: 5 }).map((_, starIndex) => (
                        <StarIcon
                          key={starIndex}
                          className="h-4 w-4"
                          filled={starIndex < review.rating}
                        />
                      ))}
                    </div>
                    <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-ink-muted">
                      Demo Sample
                    </span>
                  </div>

                  <p className="mt-6 font-serif text-2xl italic leading-relaxed text-ink">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-8 flex items-center gap-3.5 border-t border-cream-border pt-5">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-gold-dark/35 bg-cream-soft font-serif text-lg font-medium text-gold-dark"
                    aria-hidden="true"
                  >
                    {review.name.charAt(0)}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-ink">
                      {review.name}
                    </p>
                    <p className="text-xs text-gold-dark">{review.service}</p>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
