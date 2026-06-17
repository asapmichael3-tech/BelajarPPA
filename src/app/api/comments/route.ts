import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { commentSchema } from "@/lib/validations/article";
import { created, fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";

export async function GET(request: NextRequest) {
  const articleId = new URL(request.url).searchParams.get("articleId");
  if (!articleId) {
    return fail("articleId is required", 422);
  }

  const comments = await prisma.comment.findMany({
    where: { articleId },
    include: {
      author: {
        select: {
          id: true,
          name: true,
          avatar: true
        }
      }
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return ok(comments);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "USER")) {
    return fail("Unauthorized", 401);
  }

  const body = await request.json();
  const parsed = commentSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid comment payload", 422, parsed.error.flatten());
  }

  const comment = await prisma.comment.create({
    data: {
      articleId: parsed.data.articleId,
      authorId: session.sub,
      content: parsed.data.content
    }
  });

  return created(comment);
}
