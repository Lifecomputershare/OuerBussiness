export default function PortfolioSection({ section }) {
  const content = section.content || {};
  const items = content.items || [];

  if (!items.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900">
            {content.heading || "Recent projects"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {content.subheading ||
              "A selection of websites and brands we have delivered."}
          </p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <article
            key={item.id || index}
            className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5"
          >
            <h3 className="text-sm font-semibold text-zinc-900">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600">
              {item.description}
            </p>
            {item.link && (
              <a
                href={item.link}
                className="mt-3 text-xs font-medium text-zinc-900 underline"
              >
                Visit project
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

