export default function GallerySection({ section }) {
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
            {content.heading || "Gallery"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {content.subheading ||
              "Logos, layouts, and visuals created for clients."}
          </p>
        </div>
      </div>
      <div className="grid gap-4 grid-cols-2 md:grid-cols-4">
        {items.map((item, index) => (
          <div
            key={item.id || index}
            className="aspect-square overflow-hidden rounded-xl border border-zinc-200 bg-zinc-100"
          >
            {item.label && (
              <div className="flex h-full items-center justify-center px-2 text-center text-xs text-zinc-700">
                {item.label}
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

