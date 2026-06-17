import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { created, fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { editionMutationSchema } from "@/lib/validations/magazine";

export async function GET() {
  const editions = await prisma.edition.findMany({
    include: {
      category: true,
      authors: {
        include: {
          user: {
            select: {
              id: true,
              name: true,
              role: true
            }
          }
        }
      },
      articles: {
        where: {
          status: "PUBLISHED"
        },
        select: {
          id: true,
          title: true,
          slug: true
        }
      }
    },
    orderBy: {
      releaseDate: "desc"
    }
  });

  return ok(editions);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "ADMIN")) {
    return fail("Only admins can create editions", 403);
  }

  const body = await request.json();
  const parsed = editionMutationSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid edition payload", 422, parsed.error.flatten());
  }

  const magazine = await prisma.magazine.findFirst();
  if (!magazine) {
    return fail("No magazine found. Seed or create a parent magazine first.", 400);
  }

  const { featuredArticleIds, ...editionPayload } = parsed.data;
  void featuredArticleIds;

  const edition = await prisma.edition.create({
    data: {
      ...editionPayload,
      releaseDate: new Date(editionPayload.releaseDate),
      magazineId: magazine.id
    }
  });

  return created(edition);
}
