import { clearSessionCookies } from "@/lib/auth";
import { ok } from "@/lib/http";

export async function POST() {
  await clearSessionCookies();
  return ok({ loggedOut: true });
}
