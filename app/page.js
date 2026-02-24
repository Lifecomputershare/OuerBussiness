import { getHomePage, getOrCreateDefaultTheme } from "@/lib/cms";
import PageRenderer from "@/components/PageRenderer";

export const revalidate = 60;

export async function generateMetadata() {
  const page = await getHomePage();
  const baseTitle = "WebsiteForBusiness – IT services for small businesses";
  const baseDescription =
    "Website development, graphic design, and small business website solutions.";

  if (!page || !page.seo) {
    return {
      title: baseTitle,
      description: baseDescription,
    };
  }

  return {
    title: page.seo.metaTitle || baseTitle,
    description: page.seo.metaDescription || baseDescription,
    openGraph: {
      title: page.seo.ogTitle || page.seo.metaTitle || baseTitle,
      description:
        page.seo.ogDescription ||
        page.seo.metaDescription ||
        baseDescription,
      images: page.seo.ogImage ? [page.seo.ogImage] : [],
    },
  };
}

export default async function HomePage() {
  const [page, theme] = await Promise.all([
    getHomePage(),
    getOrCreateDefaultTheme(),
  ]);

  if (!page) {
    const fallbackPage = {
      sections: [
        {
          type: "hero",
          key: "hero",
          enabled: true,
          order: 0,
          content: {
            title: "WebsiteForBusiness CMS",
            subtitle:
              "A headless, page-builder CMS for IT and creative service companies.",
            primaryLabel: "Go to admin dashboard",
            primaryHref: "/admin/login",
            secondaryLabel: "View documentation",
            secondaryHref: "https://github.com",
          },
        },
      ],
    };
    return <PageRenderer page={fallbackPage} theme={theme} />;
  }

  return <PageRenderer page={page} theme={theme} />;
}
