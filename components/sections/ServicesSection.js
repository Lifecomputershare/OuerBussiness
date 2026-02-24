export default function ServicesSection({ section }) {
  const content = section.content || {};
  const items = content.items || [
    {
      title: "Website development",
      description: "Modern, fast, and maintainable websites tailored to your business goals.",
    },
    {
      title: "Graphic design",
      description: "Branding, visual identity, and marketing assets that build trust.",
    },
    {
      title: "Small business websites",
      description: "Launch-ready websites with hosting, SSL, and analytics included.",
    },
  ];

  return (
    <section id="services" className="mx-auto max-w-5xl">
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-semibold text-zinc-900">
            {content.heading || "Services"}
          </h2>
          <p className="mt-1 text-sm text-zinc-600">
            {content.subheading ||
              "Everything you need to launch and grow your online presence."}
          </p>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-3">
        {items.map((item, index) => (
          <div
            key={item.id || index}
            className="flex h-full flex-col rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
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

