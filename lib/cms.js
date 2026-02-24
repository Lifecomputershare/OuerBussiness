import { connectToDatabase } from "./db";
import { Page, ThemeSettings } from "./models";

export async function getOrCreateDefaultTheme() {
  await connectToDatabase();
  let theme = await ThemeSettings.findOne({ key: "default" }).lean();
  if (theme) {
    return theme;
  }
  const created = await ThemeSettings.create({});
  return created.toObject();
}

export async function getPageBySlug(slug) {
  await connectToDatabase();
  const page = await Page.findOne({
    slug,
    status: "published",
  }).lean();
  return page;
}

export async function getHomePage() {
  await connectToDatabase();
  const page = await Page.findOne({
    isHome: true,
    status: "published",
  }).lean();
  if (page) {
    return page;
  }
  const fallback = await Page.findOne({
    slug: "home",
    status: "published",
  }).lean();
  return fallback;
}

