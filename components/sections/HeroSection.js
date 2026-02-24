export default function HeroSection({ section }) {
  const content = section.content || {};
  const settings = section.settings || {};

  const title = content.title || "Website Development for Growing Businesses";
  const subtitle =
    content.subtitle ||
    "We design and build high-converting websites, branding, and digital experiences for small businesses.";
  const primaryLabel = content.primaryLabel || "Book a strategy call";
  const secondaryLabel = content.secondaryLabel || "View services";

  const align = settings.align || "left";

  const alignmentClass =
    align === "center"
      ? "items-center text-center"
      : "items-start text-left";

  return (
    <section className="mx-auto max-w-4xl">
      <div className={`flex flex-col gap-6 ${alignmentClass}`}>
        <p className="text-sm font-medium uppercase tracking-wide text-zinc-500">
          {content.kicker || "IT services for small businesses"}
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
          {title}
        </h1>
        <p className="max-w-2xl text-base text-zinc-600">
          {subtitle}
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={content.primaryHref || "#contact"}
            className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800"
          >
            {primaryLabel}
          </a>
          <a
            href={content.secondaryHref || "#services"}
            className="inline-flex items-center justify-center rounded-full border border-zinc-300 px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
          >
            {secondaryLabel}
          </a>
        </div>
      </div>
    </section>
  );
}

