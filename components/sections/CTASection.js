export default function CTASection({ section }) {
  const content = section.content || {};

  const heading = content.heading || "Ready to start your project?";
  const body =
    content.body ||
    "Tell us about your business and we will come back with a plan, timeline, and investment options.";
  const primaryLabel = content.primaryLabel || "Request a proposal";
  const primaryHref = content.primaryHref || "#contact";

  return (
    <section className="mx-auto max-w-3xl rounded-2xl bg-zinc-900 px-8 py-10 text-white">
      <div className="space-y-4">
        <h2 className="text-2xl font-semibold">{heading}</h2>
        <p className="text-sm text-zinc-200">{body}</p>
        <a
          href={primaryHref}
          className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100"
        >
          {primaryLabel}
        </a>
      </div>
    </section>
  );
}

