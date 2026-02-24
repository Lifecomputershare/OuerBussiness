 "use client";

import HeroSection from "./sections/HeroSection";
import ServicesSection from "./sections/ServicesSection";
import FeaturesSection from "./sections/FeaturesSection";
import PortfolioSection from "./sections/PortfolioSection";
import TestimonialsSection from "./sections/TestimonialsSection";
import GallerySection from "./sections/GallerySection";
import CTASection from "./sections/CTASection";

const sectionComponents = {
  hero: HeroSection,
  services: ServicesSection,
  features: FeaturesSection,
  portfolio: PortfolioSection,
  testimonials: TestimonialsSection,
  gallery: GallerySection,
  cta: CTASection,
};

export default function PageRenderer({ page, theme }) {
  const colors = theme?.colors || {};
  const layout = theme?.layout || {};

  const background = colors.background || "#ffffff";
  const foreground = colors.foreground || "#0f172a";

  const maxWidth = layout.maxWidth || 1200;

  return (
    <div
      style={{ backgroundColor: background, color: foreground }}
      className="min-h-screen"
    >
      <main
        className="mx-auto w-full px-4 py-12 sm:px-6 lg:px-8"
        style={{
          maxWidth:
            layout.mode === "boxed" ? `${maxWidth}px` : undefined,
        }}
      >
        {Array.isArray(page.sections) && page.sections.length > 0 ? (
          <div className="space-y-16">
            {page.sections
              .filter((section) => section.enabled !== false)
              .sort((a, b) => (a.order || 0) - (b.order || 0))
              .map((section) => {
                const Component = sectionComponents[section.type];
                if (!Component) {
                  return null;
                }
                const key = section.key || `${section.type}-${section.order}`;
                return (
                  <Component
                    key={key}
                    section={section}
                    theme={theme}
                  />
                );
              })}
          </div>
        ) : (
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-3xl font-semibold tracking-tight">
              WebsiteForBusiness CMS
            </h1>
            <p className="mt-4 text-base text-zinc-600">
              No sections are configured for this page yet. Sign in to the admin dashboard to create and customize content.
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
