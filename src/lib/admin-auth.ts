import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

export type AdminRole =
  | "SUPER_ADMIN"
  | "ADMIN"
  | "SALES_MANAGER"
  | "SALES_REP";

export interface AdminSession {
  email: string;
  name: string;
  role: AdminRole;
  exp: number;
}

const COOKIE_NAME = "er_admin_session";

function getSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.ADMIN_DEMO_PASSCODE ||
    "eternal-realty-local-dev-secret-change-in-prod"
  );
}

export function signSession(session: AdminSession): string {
  const payload = Buffer.from(JSON.stringify(session), "utf8").toString(
    "base64url"
  );
  const sig = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSession | null {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;

  const expected = createHmac("sha256", getSecret())
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as AdminSession;
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function getServerAdminSession(): Promise<AdminSession | null> {
  const jar = await cookies();
  const token = jar.get(COOKIE_NAME)?.value;
  return verifySessionToken(token);
}

export function canExportLeads(role: AdminRole): boolean {
  return role === "SUPER_ADMIN" || role === "ADMIN" || role === "SALES_MANAGER";
}

export function canManageInventory(role: AdminRole): boolean {
  return role === "SUPER_ADMIN" || role === "ADMIN";
}

export const ADMIN_COOKIE_NAME = COOKIE_NAME;
