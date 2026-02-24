import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { ThemeSettings } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  await connectToDatabase();
  let theme = await ThemeSettings.findOne({ key: "default" }).lean();
  if (!theme) {
    const created = await ThemeSettings.create({});
    theme = created.toObject();
  }
  return NextResponse.json({ theme });
}

export async function PUT(request) {
  const user = await getCurrentUser();
  if (!user || user.role !== "admin") {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();

  await connectToDatabase();

  const update = {};

  if (body.colors && typeof body.colors === "object") {
    update.colors = body.colors;
  }

  if (body.fonts && typeof body.fonts === "object") {
    update.fonts = body.fonts;
  }

  if (body.layout && typeof body.layout === "object") {
    update.layout = body.layout;
  }

  if (body.buttons && typeof body.buttons === "object") {
    update.buttons = body.buttons;
  }

  if (body.navbar && typeof body.navbar === "object") {
    update.navbar = body.navbar;
  }

  if (body.footer && typeof body.footer === "object") {
    update.footer = body.footer;
  }

  if (
    body.themeMode &&
    ["light", "dark", "system", "custom"].includes(body.themeMode)
  ) {
    update.themeMode = body.themeMode;
  }

  const theme = await ThemeSettings.findOneAndUpdate(
    { key: "default" },
    { $set: update },
    { new: true, upsert: true }
  ).lean();

  return NextResponse.json({ theme });
}

