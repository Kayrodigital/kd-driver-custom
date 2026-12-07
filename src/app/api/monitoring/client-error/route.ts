import { after, NextResponse } from "next/server";
import { z } from "zod";
import { bookingIncidentCodes } from "@/domain/booking/incident";
import { getClientIp } from "@/infrastructure/rate-limit/client-ip";
import { checkRateLimit } from "@/infrastructure/rate-limit/supabase-rate-limiter";
import { notifyIncident } from "@/infrastructure/notifications/booking-alerts";

const schema = z.object({ code: z.enum(bookingIncidentCodes) }).strict();
export async function POST(request: Request) {
  if (request.headers.get("sec-fetch-site") !== "same-origin") return new Response(null, { status: 403 });
  try {
    const { allowed } = await checkRateLimit(`booking-client-error:${getClientIp(request)}`, 600, 4);
    if (!allowed) return new Response(null, { status: 429 });
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return new Response(null, { status: 400 });
    const { code } = parsed.data;
    after(() => notifyIncident(code === "PLACES_UNAVAILABLE" ? "places" : "routes", { code }));
    return new Response(null, { status: 204 });
  } catch {
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
