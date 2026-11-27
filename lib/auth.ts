import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { prisma } from "@/lib/prisma";

export async function getCurrentUser() {
  // 1. Read cookies from the incoming request
  const cookieStore = await cookies();

  const token = cookieStore.get("pulse_session")?.value;

  // 2. Check if a session exists
  if (!token) {
    return null;
  }

  // 3. Get the secret key
  const secret = process.env.AUTH_SECRET;

  if (!secret) {
    throw new Error("AUTH_SECRET is not configured.");
  }

  const secretKey = new TextEncoder().encode(secret);

  // 4. Verify the JWT
  let userId: string;

  try {
    const { payload } = await jwtVerify(token, secretKey);

    if (!payload.sub) {
      return null;
    }

    userId = payload.sub;
  } catch {
    return null;
  }

  // 5. Find the user in PostgreSQL
  const user = await prisma.user.findUnique({
    where: {
      id: userId,
    },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
    },
  });

  return user;
}
