import { prisma } from "@/lib/prisma";
import { createSessionCookies, verifyPassword } from "@/lib/auth";
import { fail, ok } from "@/lib/http";
import { loginSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = loginSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid login payload", 422, parsed.error.flatten());
  }

  const user = await prisma.user.findUnique({
    where: { email: parsed.data.email }
  });

  if (!user) {
    return fail("Invalid credentials", 401);
  }

  const isValid = await verifyPassword(parsed.data.password, user.passwordHash);

  if (!isValid) {
    return fail("Invalid credentials", 401);
  }

  await createSessionCookies({
    sub: user.id,
    email: user.email,
    name: user.name,
    role: user.role
  });

  return ok({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role
  });
}
