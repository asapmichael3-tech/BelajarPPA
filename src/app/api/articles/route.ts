import { prisma } from "@/lib/prisma";
import { created, fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { articleMutationSchema } from "@/lib/validations/article";
import { calculateReadingTime, slugify } from "@/lib/utils";
import { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const search = searchParams.get("search");
  const category = searchParams.get("category");
  const sort = searchParams.get("sort") || "newest";

  const articles = await prisma.article.findMany({
    where: {
      status: "PUBLISHED",
      ...(search
        ? {
            OR: [
              { title: { contains: search, mode: "insensitive" } },
              { excerpt: { contains: search, mode: "insensitive" } }
            ]
          }
        : {}),
      ...(category
        ? {
            category: {
              slug: category
            }
          }
        : {})
    },
    orderBy: sort === "oldest" ? { publishedAt: "asc" } : { publishedAt: "desc" },
    include: {
      author: {
        select: {
          name: true
        }
      },
      category: true
    }
  });

  return ok(articles);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "AUTHOR")) {
    return fail("Forbidden", 403);
  }

  const body = await request.json();
  const parsed = articleMutationSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid article payload", 422, parsed.error.flatten());
  }

  const article = await prisma.article.create({
    data: {
      ...parsed.data,
      slug: slugify(parsed.data.title),
      readingTime: calculateReadingTime(parsed.data.content),
      authorId: session.sub,
      publishedAt: parsed.data.status === "PUBLISHED" ? new Date() : null
    }
  });

  return created(article);
}
