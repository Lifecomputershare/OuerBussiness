import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/db";
import { User } from "@/lib/models";
import { comparePassword, ensureDefaultAdmin, signAuthToken } from "@/lib/auth";

export async function POST(request) {
  await connectToDatabase();

  await ensureDefaultAdmin();

  const body = await request.json();
  const email = typeof body.email === "string" ? body.email.toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return NextResponse.json(
      { message: "Email and password are required" },
      { status: 400 }
    );
  }

  const user = await User.findOne({ email }).exec();

  if (!user) {
    return NextResponse.json(
      { message: "Invalid email or password" },
      { status: 401 }
    );
  }

  const passwordValid = await comparePassword(password, user.passwordHash);

  if (!passwordValid) {
    return NextResponse.json(
      { message: "Invalid email or password" },
      { status: 401 }
    );
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = signAuthToken(user);

  const response = NextResponse.json({
    user: {
      id: user._id.toString(),
      email: user.email,
      role: user.role,
      name: user.name || "",
    },
  });

  const maxAgeSeconds = 60 * 60 * 24 * 7;

  response.cookies.set("auth", token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: maxAgeSeconds,
  });

  return response;
}

