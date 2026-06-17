import { NextRequest } from "next/server";
import { prisma } from "@/lib/prisma";
import { fail, ok } from "@/lib/http";
import { getSessionFromRequest, hasRequiredRole } from "@/lib/permissions";
import { editionMutationSchema } from "@/lib/validations/magazine";

type Params = {
  params: Promise<{ id: string }>;
};

export async function PATCH(request: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "ADMIN")) {
    return fail("Only admins can update editions", 403);
  }

  const { id } = await params;
  const body = await request.json();
  const parsed = editionMutationSchema.partial().safeParse(body);

  if (!parsed.success) {
    return fail("Invalid edition payload", 422, parsed.error.flatten());
  }

  const { featuredArticleIds, ...editionPayload } = parsed.data;
  void featuredArticleIds;

  const updated = await prisma.edition.update({
    where: { id },
    data: {
      ...editionPayload,
      ...(editionPayload.releaseDate ? { releaseDate: new Date(editionPayload.releaseDate) } : {})
    }
  });

  return ok(updated);
}

export async function DELETE(request: NextRequest, { params }: Params) {
  const session = await getSessionFromRequest(request);
  if (!session || !hasRequiredRole(session.role, "ADMIN")) {
    return fail("Only admins can delete editions", 403);
  }

  const { id } = await params;
  await prisma.edition.delete({
    where: { id }
  });

  return ok({ deleted: true, id });
}
