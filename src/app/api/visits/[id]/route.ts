import { NextResponse } from "next/server";
import { updateVisit } from "@/lib/store";
import { visitPatchSchema } from "@/lib/validation";
import { getServerAdminSession } from "@/lib/admin-auth";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { id } = await context.params;
    const body = await request.json();
    const parsed = visitPatchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid visit update." }, { status: 400 });
    }

    const updated = await updateVisit(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Site visit not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, visit: updated });
  } catch {
    return NextResponse.json({ error: "Unable to update site visit." }, { status: 500 });
  }
}
