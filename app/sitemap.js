import { connectToDatabase } from "@/lib/db";
import { Page } from "@/lib/models";

export default async function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  await connectToDatabase();

  const pages = await Page.find({ status: "published" })
    .select("path updatedAt")
    .lean();

  const routes = pages.map((page) => ({
    url: `${baseUrl}${page.path}`,
    lastModified: page.updatedAt || new Date(),
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
    },
    ...routes,
  ];
}

