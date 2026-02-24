export default function TestimonialsSection({ section }) {
  const content = section.content || {};
  const items = content.items || [];

  if (!items.length) {
    return null;
  }

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-zinc-900">
          {content.heading || "What clients say"}
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          {content.subheading ||
            "Small business owners who partnered with us to grow online."}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <figure
            key={item.id || index}
            className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5"
          >
            <blockquote className="text-sm text-zinc-700">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-4 text-xs text-zinc-600">
              <span className="font-semibold text-zinc-900">
                {item.name}
              </span>
              {item.role && (
                <>
                  {" "}
                  · {item.role}
                </>
              )}
              {item.company && (
                <>
                  {" "}
                  at {item.company}
                </>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

