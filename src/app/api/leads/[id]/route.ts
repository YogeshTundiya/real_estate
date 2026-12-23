import { NextResponse } from "next/server";
import { updateLead } from "@/lib/store";
import { leadPatchSchema } from "@/lib/validation";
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
    const parsed = leadPatchSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid update payload." },
        { status: 400 }
      );
    }

    const updated = await updateLead(id, parsed.data);
    if (!updated) {
      return NextResponse.json({ error: "Lead not found." }, { status: 404 });
    }

    return NextResponse.json({ ok: true, lead: updated });
  } catch {
    return NextResponse.json({ error: "Update failed." }, { status: 500 });
  }
}
