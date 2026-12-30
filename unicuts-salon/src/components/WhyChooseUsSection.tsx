import { WHY_CHOOSE_US, type WhyChooseUsItem } from "@/data/salonData";
import {
  AwardIcon,
  HeartIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "./Icons";
import ScrollReveal from "./ScrollReveal";
import SectionHeading from "./SectionHeading";

function FeatureIcon({ id }: { id: WhyChooseUsItem["id"] }) {
  switch (id) {
    case "stylists":
      return <SparklesIcon className="h-6 w-6" />;
    case "hygiene":
      return <ShieldCheckIcon className="h-6 w-6" />;
    case "products":
      return <AwardIcon className="h-6 w-6" />;
    case "care":
      return <HeartIcon className="h-6 w-6" />;
  }
}

export default function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="theme-light bg-cream py-24 text-ink sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <ScrollReveal>
          <SectionHeading
            theme="light"
            eyebrow="Why Choose Us"
            title="Care You Can Feel Every Visit"
            description="Thoughtful standards in skill, cleanliness, product quality, and personal attention make Unicuts Salon your trusted neighbourhood studio."
          />
        </ScrollReveal>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_CHOOSE_US.map((item, index) => (
            <ScrollReveal key={item.id} delayMs={index * 70}>
              <article className="elevation-soft group flex h-full flex-col rounded-2xl border border-cream-border bg-white p-7 hover:-translate-y-0.5 hover:border-gold-dark/60 hover:shadow-[var(--shadow-card)]">
                <div className="flex h-13 w-13 items-center justify-center rounded-full border border-gold-dark/30 bg-cream-soft text-gold-dark transition-colors duration-300 group-hover:border-gold-dark group-hover:bg-obsidian group-hover:text-gold">
                  <FeatureIcon id={item.id} />
                </div>

                <h3 className="mt-6 font-serif text-2xl font-medium text-ink">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  {item.description}
                </p>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
