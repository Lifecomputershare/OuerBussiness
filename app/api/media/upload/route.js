import { NextResponse } from "next/server";
import { getCloudinary } from "@/lib/cloudinary";
import { connectToDatabase } from "@/lib/db";
import { Media } from "@/lib/models";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(request) {
  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const formData = await request.formData();
  const file = formData.get("file");

  if (!file) {
    return NextResponse.json({ message: "File is required" }, { status: 400 });
  }

  const arrayBuffer = await file.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);

  const cloudinary = getCloudinary();

  const result = await new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: "websiteforbusiness",
        resource_type: "auto",
      },
      (error, uploadResult) => {
        if (error) {
          reject(error);
          return;
        }
        resolve(uploadResult);
      }
    );

    uploadStream.end(buffer);
  });

  await connectToDatabase();

  const media = await Media.create({
    publicId: result.public_id,
    url: result.url,
    secureUrl: result.secure_url,
    resourceType: result.resource_type,
    type: result.type,
    format: result.format,
    bytes: result.bytes,
    width: result.width,
    height: result.height,
    folder: result.folder,
    metadata: result,
    uploadedBy: user.id,
  });

  return NextResponse.json(
    {
      media: {
        id: media._id.toString(),
        publicId: media.publicId,
        url: media.url,
        secureUrl: media.secureUrl,
      },
    },
    { status: 201 }
  );
}

