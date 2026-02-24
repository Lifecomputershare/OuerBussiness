import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { Media } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  await connectToDatabase();

  const { searchParams } = new URL(request.url);
  const limitParam = searchParams.get("limit");
  const cursor = searchParams.get("cursor");

  const limit = Math.min(
    50,
    Math.max(1, Number.isNaN(Number(limitParam)) ? 20 : Number(limitParam))
  );

  const query = {};

  if (cursor) {
    query._id = { $lt: cursor };
  }

  const items = await Media.find(query)
    .sort({ _id: -1 })
    .limit(limit + 1)
    .lean();

  let nextCursor = null;

  if (items.length > limit) {
    const last = items.pop();
    nextCursor = last._id.toString();
  }

  return NextResponse.json({
    items: items.map((item) => ({
      id: item._id.toString(),
      publicId: item.publicId,
      url: item.url,
      secureUrl: item.secureUrl,
      width: item.width,
      height: item.height,
      bytes: item.bytes,
      createdAt: item.createdAt,
    })),
    nextCursor,
  });
}

