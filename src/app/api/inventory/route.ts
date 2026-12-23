import { NextResponse } from "next/server";
import { readStore, updateInventoryUnit } from "@/lib/store";
import { inventoryPatchSchema } from "@/lib/validation";
import { canManageInventory, getServerAdminSession } from "@/lib/admin-auth";

export async function GET() {
  const store = await readStore();
  return NextResponse.json({ inventory: store.inventory });
}

export async function PATCH(request: Request) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!canManageInventory(session.role)) {
    return NextResponse.json(
      { error: "Only Admin or Super Admin roles can modify inventory." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const id = typeof body?.id === "string" ? body.id : "";
    const parsed = inventoryPatchSchema.safeParse(body);
    if (!id || !parsed.success) {
      return NextResponse.json({ error: "Invalid inventory update." }, { status: 400 });
    }
    const updated = await updateInventoryUnit(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Unit not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, unit: updated });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
