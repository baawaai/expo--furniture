interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === "center" ? "text-center mx-auto" : "text-left";
  const maxDesc = align === "center" ? "max-w-2xl mx-auto" : "max-w-xl";

  return (
    <div className={`mb-12 md:mb-16 ${alignClass}`}>
      {eyebrow ? (
        <p
          className={`mb-3 text-xs font-medium uppercase tracking-[0.25em] ${
            light ? "text-gold" : "text-gold-muted"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`font-display text-4xl font-light tracking-tight md:text-5xl lg:text-[3.25rem] ${
          light ? "text-warm-white" : "text-espresso"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-4 text-base leading-relaxed md:text-lg ${
            light ? "text-sand/90" : "text-walnut/80"
          } ${maxDesc}`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}