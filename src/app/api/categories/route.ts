import { NextRequest } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { created, fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { slugify } from "@/lib/utils";

const categorySchema = z.object({
  name: z.string().min(2).max(80),
  description: z.string().max(240).optional()
});

export async function GET() {
  const categories = await prisma.category.findMany({
    orderBy: { name: "asc" },
    include: {
      _count: {
        select: {
          articles: true,
          editions: true
        }
      }
    }
  });

  return ok(categories);
}

export async function POST(request: NextRequest) {
  const session = await getSessionFromRequest(request);

  if (!session || !hasRequiredRole(session.role, "MODERATOR")) {
    return fail("Only moderators and admins can create categories", 403);
  }

  const body = await request.json();
  const parsed = categorySchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid category payload", 422, parsed.error.flatten());
  }

  const category = await prisma.category.create({
    data: {
      name: parsed.data.name,
      slug: slugify(parsed.data.name),
      description: parsed.data.description
    }
  });

  return created(category);
}
