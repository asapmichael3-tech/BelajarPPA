import { prisma } from "@/lib/prisma";
import { created, fail } from "@/lib/http";
import { hashPassword } from "@/lib/auth";
import { registerSchema } from "@/lib/validations/auth";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = registerSchema.safeParse(body);

  if (!parsed.success) {
    return fail("Invalid register payload", 422, parsed.error.flatten());
  }

  const existingUser = await prisma.user.findUnique({
    where: { email: parsed.data.email }
  });

  if (existingUser) {
    return fail("Email is already registered", 409);
  }

  const user = await prisma.user.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash: await hashPassword(parsed.data.password)
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true
    }
  });

  return created(user);
}
