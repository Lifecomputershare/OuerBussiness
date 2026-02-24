export default function FeaturesSection({ section }) {
  const content = section.content || {};
  const items = content.items || [
    {
      title: "Conversion-focused design",
      description: "Clear messaging, strong calls-to-action, and layouts that generate leads.",
    },
    {
      title: "Fast performance",
      description: "Next.js, image optimization, and best practices for quick load times.",
    },
    {
      title: "Maintenance included",
      description: "Updates, security, and monitoring handled for you.",
    },
  ];

  return (
    <section className="mx-auto max-w-5xl">
      <div className="mb-6">
        <h2 className="text-2xl font-semibold text-zinc-900">
          {content.heading || "Why work with us"}
        </h2>
        <p className="mt-1 text-sm text-zinc-600">
          {content.subheading ||
            "We handle the technical details so you can focus on running your business."}
        </p>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item.id || index}
            className="rounded-xl border border-zinc-200 bg-white p-5"
          >
            <h3 className="text-sm font-semibold text-zinc-900">
              {item.title}
            </h3>
            <p className="mt-2 text-sm text-zinc-600">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

