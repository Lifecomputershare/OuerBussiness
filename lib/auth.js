import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectToDatabase } from "./db";
import { User } from "./models";

function getJwtSecret() {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return secret;
}

function getJwtExpiresIn() {
  return process.env.JWT_EXPIRES_IN || "7d";
}

export async function hashPassword(password) {
  const saltRounds = 10;
  const salt = await bcrypt.genSalt(saltRounds);
  return bcrypt.hash(password, salt);
}

export async function comparePassword(password, hash) {
  return bcrypt.compare(password, hash);
}

export function signAuthToken(user) {
  const payload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role,
  };
  const secret = getJwtSecret();
  const expiresIn = getJwtExpiresIn();
  return jwt.sign(payload, secret, { expiresIn });
}

export function verifyAuthToken(token) {
  try {
    const secret = getJwtSecret();
    return jwt.verify(token, secret);
  } catch {
    return null;
  }
}

export async function getCurrentUser() {
  const cookieStore = cookies();
  const token = cookieStore.get("auth")?.value;
  if (!token) {
    return null;
  }
  const payload = verifyAuthToken(token);
  if (!payload) {
    return null;
  }
  await connectToDatabase();
  const user = await User.findById(payload.userId).lean();
  if (!user) {
    return null;
  }
  return {
    id: user._id.toString(),
    email: user.email,
    role: user.role,
    name: user.name || "",
  };
}

export async function ensureDefaultAdmin() {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminEmail || !adminPassword) {
    return null;
  }
  await connectToDatabase();
  const existingAdmin = await User.findOne({ role: "admin" }).lean();
  if (existingAdmin) {
    return existingAdmin;
  }
  const existingByEmail = await User.findOne({ email: adminEmail }).lean();
  if (existingByEmail) {
    return existingByEmail;
  }
  const passwordHash = await hashPassword(adminPassword);
  const admin = await User.create({
    email: adminEmail,
    passwordHash,
    role: "admin",
    name: "Admin",
  });
  return admin.toObject();
}

