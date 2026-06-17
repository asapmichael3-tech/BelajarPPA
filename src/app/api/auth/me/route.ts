import { NextRequest } from "next/server";
import { fail, ok } from "@/lib/http";
import { getSessionFromRequest } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session) {
    return fail("Unauthenticated", 401);
  }

  const user = await prisma.user.findUnique({
    where: { id: session.sub },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      avatar: true,
      bio: true,
      _count: {
        select: {
          articles: true,
          bookmarks: true,
          followers: true,
          following: true
        }
      }
    }
  });

  if (!user) {
    return fail("User not found", 404);
  }

  return ok(user);
}
