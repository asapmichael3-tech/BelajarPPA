import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { created, fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { z } from "zod";

const bookmarkSchema = z.object({
  articleId: z.string().cuid()
});

export async function GET(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "USER")) {
    return fail("Unauthorized", 401);
  }

  const bookmarks = await prisma.bookmark.findMany({
    where: { userId: session.sub },
    include: {
      article: {
        select: {
          id: true,
          title: true,
          slug: true,
          thumbnail: true
        }
      }
    }
  });

  return ok(bookmarks);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "USER")) {
    return fail("Unauthorized", 401);
  }

  const body = await request.json();
  const parsed = bookmarkSchema.safeParse(body);
  if (!parsed.success) {
    return fail("Invalid bookmark payload", 422, parsed.error.flatten());
  }

  const bookmark = await prisma.bookmark.create({
    data: {
      articleId: parsed.data.articleId,
      userId: session.sub
    }
  });

  return created(bookmark);
}
