import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  getServerAdminSession,
  signSession,
  type AdminRole,
} from "@/lib/admin-auth";

const DEMO_PASSCODE = process.env.ADMIN_DEMO_PASSCODE || "eternal-admin-2026";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ authenticated: false }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, session });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const passcode = typeof body?.passcode === "string" ? body.passcode.trim() : "";
    const requestedRole = (body?.role as AdminRole | undefined) ?? "SUPER_ADMIN";

    const allowedRoles: AdminRole[] = [
      "SUPER_ADMIN",
      "ADMIN",
      "SALES_MANAGER",
      "SALES_REP",
    ];
    const role: AdminRole = allowedRoles.includes(requestedRole)
      ? requestedRole
      : "ADMIN";

    if (passcode !== DEMO_PASSCODE) {
      return NextResponse.json(
        { error: "Invalid admin passcode." },
        { status: 401 }
      );
    }

    const session = {
      email: `${role.toLowerCase().replace("_", ".")}@eternalrealty.local`,
      name:
        role === "SUPER_ADMIN"
          ? "Super Admin"
          : role === "ADMIN"
            ? "Operations Admin"
            : role === "SALES_MANAGER"
              ? "Sales Manager"
              : "Sales Representative",
      role,
      exp: Date.now() + 1000 * 60 * 60 * 8,
    };

    const token = signSession(session);
    const res = NextResponse.json({ ok: true, session });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 8,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Sign-in failed." }, { status: 500 });
  }
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.delete(ADMIN_COOKIE_NAME);
  return res;
}
