import { cookies } from "next/headers";
import { createSessionCookies, verifyRefreshToken } from "@/lib/auth";
import { fail, ok } from "@/lib/http";
import { prisma } from "@/lib/prisma";

export async function POST() {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refresh_token")?.value;

  if (!refreshToken) {
    return fail("Refresh token is missing", 401);
  }

  try {
    const payload = await verifyRefreshToken(refreshToken);

    const user = await prisma.user.findUnique({
      where: { id: payload.sub }
    });

    if (!user) {
      return fail("User not found", 404);
    }

    await createSessionCookies({
      sub: user.id,
      email: user.email,
      name: user.name,
      role: user.role
    });

    return ok({ refreshed: true });
  } catch {
    return fail("Invalid refresh token", 401);
  }
}
