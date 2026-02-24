import { notFound } from "next/navigation";
import { getOrCreateDefaultTheme, getPageBySlug } from "@/lib/cms";
import PageRenderer from "@/components/PageRenderer";

export const revalidate = 60;

export async function generateMetadata({ params }) {
  const slug = params.slug;
  const page = await getPageBySlug(slug);

  const baseTitle = "WebsiteForBusiness";
  const baseDescription =
    "Website development, graphic design, and small business website solutions.";

  if (!page || !page.seo) {
    return {
      title: baseTitle,
      description: baseDescription,
    };
  }

  return {
    title: page.seo.metaTitle || `${page.title} – WebsiteForBusiness`,
    description: page.seo.metaDescription || baseDescription,
    openGraph: {
      title: page.seo.ogTitle || page.seo.metaTitle || page.title,
      description:
        page.seo.ogDescription ||
        page.seo.metaDescription ||
        baseDescription,
      images: page.seo.ogImage ? [page.seo.ogImage] : [],
    },
  };
}

export default async function DynamicPage({ params }) {
  const slug = params.slug;
  const [page, theme] = await Promise.all([
    getPageBySlug(slug),
    getOrCreateDefaultTheme(),
  ]);

  if (!page) {
    notFound();
  }

  return <PageRenderer page={page} theme={theme} />;
}
