import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Page } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

export async function GET(request, { params }) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();

  const page = await Page.findById(params.id).lean();

  if (!page) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ page });
}

export async function PUT(request, { params }) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "editor")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();

  await connectToDatabase();

  const update = {};

  if (typeof body.title === "string" && body.title.trim().length > 0) {
    update.title = body.title.trim();
  }

  if (typeof body.slug === "string" && body.slug.trim().length > 0) {
    update.slug = body.slug.trim().toLowerCase();
  }

  if (typeof body.path === "string" && body.path.trim().length > 0) {
    update.path = body.path.trim();
  }

  if (
    typeof body.status === "string" &&
    ["draft", "published"].includes(body.status)
  ) {
    update.status = body.status;
  }

  if (typeof body.isHome === "boolean") {
    update.isHome = body.isHome;
  }

  if (Array.isArray(body.sections)) {
    update.sections = body.sections;
  }

  if (body.seo && typeof body.seo === "object") {
    update.seo = body.seo;
  }

  update.updatedBy = user.id;

  const page = await Page.findByIdAndUpdate(
    params.id,
    { $set: update },
    { new: true }
  ).lean();

  if (!page) {
    return NextResponse.json({ message: "Not found" }, { status: 404 });
  }

  return NextResponse.json({ page });
}

