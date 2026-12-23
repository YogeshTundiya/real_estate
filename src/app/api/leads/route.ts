import { NextResponse } from "next/server";
import { createLeadFromSubmission, readStore } from "@/lib/store";
import { leadSubmissionSchema } from "@/lib/validation";
import { getServerAdminSession } from "@/lib/admin-auth";

// Simple sliding-window rate limiter per IP (max 12 submissions / 5 min)
const rateBucket = new Map<string, number[]>();
const WINDOW_MS = 5 * 60 * 1000;
const MAX_REQUESTS = 12;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (rateBucket.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS) {
    rateBucket.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateBucket.set(ip, recent);
  return false;
}

export async function GET(request: Request) {
  const session = await getServerAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const priority = searchParams.get("priority");
  const search = searchParams.get("q")?.trim().toLowerCase();

  const store = await readStore();
  let leads = store.leads;

  if (status && status !== "All") {
    leads = leads.filter((l) => l.status === status);
  }
  if (priority && priority !== "All") {
    leads = leads.filter((l) => l.priority === priority);
  }
  if (search) {
    leads = leads.filter(
      (l) =>
        l.fullName.toLowerCase().includes(search) ||
        l.mobile.includes(search) ||
        (l.configuration ?? "").toLowerCase().includes(search) ||
        l.source.toLowerCase().includes(search)
    );
  }

  return NextResponse.json({ leads });
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "local-client";

    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many submissions in a short period. Please wait a few minutes." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const parsed = leadSubmissionSchema.safeParse(body);

    if (!parsed.success) {
      const firstError =
        parsed.error.issues[0]?.message ?? "Invalid enquiry details.";
      return NextResponse.json(
        { error: firstError, issues: parsed.error.flatten().fieldErrors },
        { status: 400 }
      );
    }

    // Silent honeypot protection against automated form spam
    if (parsed.data.website && parsed.data.website.trim().length > 0) {
      return NextResponse.json({ ok: true, id: "accepted" });
    }

    const result = await createLeadFromSubmission(parsed.data);

    return NextResponse.json(
      {
        ok: true,
        lead: {
          id: result.lead.id,
          status: result.lead.status,
          priority: result.lead.priority,
          assignedRep: result.lead.assignedRep,
          possibleDuplicate: result.duplicateDetected,
        },
        visit: result.visit
          ? {
              id: result.visit.id,
              status: result.visit.status,
              requestedDate: result.visit.requestedDate,
              timeSlot: result.visit.timeSlot,
            }
          : null,
        message:
          parsed.data.source === "Site Visit Request"
            ? "Your site visit request has been logged. Our sales desk will contact you to confirm an appointment."
            : parsed.data.source === "Cost Sheet Request"
              ? "Your cost sheet request has been logged. An advisor will share the authorized pricing document."
              : "Thank you for your enquiry. Our sales desk will reach out shortly.",
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your enquiry right now. Please try again." },
      { status: 500 }
    );
  }
}
