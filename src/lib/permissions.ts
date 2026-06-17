import { NextRequest } from "next/server";
import { verifyAccessToken } from "@/lib/auth";

export const ROLE_HIERARCHY = {
  USER: 1,
  AUTHOR: 2,
  MODERATOR: 3,
  ADMIN: 4
} as const;

export async function getSessionFromRequest(request: NextRequest) {
  const token = request.cookies.get("access_token")?.value;
  if (!token) return null;

  try {
    return await verifyAccessToken(token);
  } catch {
    return null;
  }
}

export function hasRequiredRole(userRole: keyof typeof ROLE_HIERARCHY, minimumRole: keyof typeof ROLE_HIERARCHY) {
  return ROLE_HIERARCHY[userRole] >= ROLE_HIERARCHY[minimumRole];
}
