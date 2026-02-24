import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Page } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();

  const pages = await Page.find({})
    .sort({ createdAt: -1 })
    .select("title slug path status isHome createdAt updatedAt")
    .lean();

  return NextResponse.json({
    pages: pages.map((page) => ({
      id: page._id.toString(),
      title: page.title,
      slug: page.slug,
      path: page.path,
      status: page.status,
      isHome: page.isHome,
      createdAt: page.createdAt,
      updatedAt: page.updatedAt,
    })),
  });
}

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user || (user.role !== "admin" && user.role !== "editor")) {
    return NextResponse.json({ message: "Forbidden" }, { status: 403 });
  }

  const body = await request.json();

  const title =
    typeof body.title === "string" && body.title.trim().length > 0
      ? body.title.trim()
      : "";
  const slug =
    typeof body.slug === "string" && body.slug.trim().length > 0
      ? body.slug.trim().toLowerCase()
      : "";
  const path =
    typeof body.path === "string" && body.path.trim().length > 0
      ? body.path.trim()
      : "";

  if (!title || !slug || !path) {
    return NextResponse.json(
      { message: "Title, slug, and path are required" },
      { status: 400 }
    );
  }

  await connectToDatabase();

  const existing = await Page.findOne({ $or: [{ slug }, { path }] }).lean();
  if (existing) {
    return NextResponse.json(
      { message: "A page with this slug or path already exists" },
      { status: 409 }
    );
  }

  const page = await Page.create({
    title,
    slug,
    path,
    status: "draft",
    isHome: Boolean(body.isHome),
    sections: body.sections || [],
    seo: body.seo || {},
    createdBy: user.id,
    updatedBy: user.id,
  });

  return NextResponse.json(
    {
      page: {
        id: page._id.toString(),
        title: page.title,
        slug: page.slug,
        path: page.path,
        status: page.status,
        isHome: page.isHome,
      },
    },
    { status: 201 }
  );
}

