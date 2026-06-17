import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";

const likeSchema = z.object({
  articleId: z.string().cuid()
});

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session || !hasRequiredRole(session.role, "USER")) {
    return fail("Unauthorized", 401);
  }

  const body = await request.json();
  const parsed = likeSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid like payload", 422, parsed.error.flatten());
  }

  const existingLike = await prisma.like.findUnique({
    where: {
      userId_articleId: {
        userId: session.sub,
        articleId: parsed.data.articleId
      }
    }
  });

  if (existingLike) {
    await prisma.like.delete({
      where: {
        id: existingLike.id
      }
    });

    return ok({ liked: false });
  }

  await prisma.like.create({
    data: {
      userId: session.sub,
      articleId: parsed.data.articleId
    }
  });

  return ok({ liked: true });
}
