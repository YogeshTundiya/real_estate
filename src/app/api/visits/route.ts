import { NextResponse } from "next/server";
import { readStore } from "@/lib/store";
import { getServerAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const store = await readStore();
  return NextResponse.json({ visits: store.visits });
}
