import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { articleMutationSchema } from "@/lib/validations/article";
import { calculateReadingTime, slugify } from "@/lib/utils";

type Params = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(request);

  if (!session || !hasRequiredRole(session.role, "AUTHOR")) {
    return fail("Forbidden", 403);
  }

  const { id } = await params;
  const existingArticle = await prisma.article.findUnique({
    where: { id },
    select: { authorId: true }
  });

  if (!existingArticle) {
    return fail("Article not found", 404);
  }

  const canEdit = existingArticle.authorId === session.sub || hasRequiredRole(session.role, "MODERATOR");

  if (!canEdit) {
    return fail("You can only edit your own article", 403);
  }

  const body = await request.json();
  const parsed = articleMutationSchema.partial().safeParse(body);

  if (!parsed.success) {
    return fail("Invalid article payload", 422, parsed.error.flatten());
  }

  const article = await prisma.article.update({
    where: { id },
    data: {
      ...parsed.data,
      ...(parsed.data.title ? { slug: slugify(parsed.data.title) } : {}),
      ...(parsed.data.content ? { readingTime: calculateReadingTime(parsed.data.content) } : {}),
      ...(parsed.data.status === "PUBLISHED" ? { publishedAt: new Date() } : {})
    }
  });

  return ok(article);
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(request);

  if (!session || !hasRequiredRole(session.role, "AUTHOR")) {
    return fail("Forbidden", 403);
  }

  const { id } = await params;
  const existingArticle = await prisma.article.findUnique({
    where: { id },
    select: { authorId: true }
  });

  if (!existingArticle) {
    return fail("Article not found", 404);
  }

  const canDelete = existingArticle.authorId === session.sub || hasRequiredRole(session.role, "ADMIN");

  if (!canDelete) {
    return fail("You can only delete your own article", 403);
  }

  await prisma.article.delete({ where: { id } });

  return ok({ deleted: true, id });
}
