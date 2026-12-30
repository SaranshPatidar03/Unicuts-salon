interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "center" | "left";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  theme = "dark",
  align = "center",
}: SectionHeadingProps) {
  const isLight = theme === "light";
  const isCenter = align === "center";

  return (
    <div
      className={`max-w-2xl ${isCenter ? "mx-auto text-center" : "text-left"}`}
    >
      <div
        className={`mb-4 flex items-center gap-3 ${
          isCenter ? "justify-center" : "justify-start"
        }`}
      >
        <span
          className={`h-px w-8 ${isLight ? "bg-gold-dark" : "bg-gold"}`}
          aria-hidden="true"
        />
        <span
          className={`text-xs font-medium uppercase tracking-[0.26em] ${
            isLight ? "text-gold-dark" : "text-gold"
          }`}
        >
          {eyebrow}
        </span>
        {isCenter && (
          <span
            className={`h-px w-8 ${isLight ? "bg-gold-dark" : "bg-gold"}`}
            aria-hidden="true"
          />
        )}
      </div>

      <h2
        className={`font-serif text-4xl font-medium leading-[1.12] tracking-tight sm:text-5xl ${
          isLight ? "text-ink" : "text-cream"
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-sm leading-relaxed sm:text-base ${
            isLight ? "text-ink-muted" : "text-sand"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
