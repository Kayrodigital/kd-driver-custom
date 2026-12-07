import { after, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit } from "@/infrastructure/rate-limit/supabase-rate-limiter";
import { getClientIp } from "@/infrastructure/rate-limit/client-ip";
import { createAdminClient } from "@/infrastructure/supabase/admin-client";
import { notifyIncident, sendOperationalEmail } from "@/infrastructure/notifications/booking-alerts";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().min(6).max(30).regex(/^[+\d ().-]+$/),
  journey: z.string().trim().min(5).max(600),
}).strict();

export async function POST(request: Request) {
  try {
    const { allowed } = await checkRateLimit(`booking-callback:${getClientIp(request)}`, 600, 4);
    if (!allowed) return new Response(null, { status: 429 });
    const parsed = schema.safeParse(await request.json().catch(() => null));
    if (!parsed.success) return new Response(null, { status: 400 });
    const { name, phone, journey } = parsed.data;
    const { data, error } = await createAdminClient().from("booking_callbacks").insert(parsed.data).select("id").single();
    if (error) throw new Error("Callback storage failure");
    after(async () => {
      const sent = await sendOperationalEmail(process.env.BREVO_OWNER_EMAIL, "KDRIVE · demande de rappel", [
        `Demande de rappel : ${data.id}`, `Nom : ${name}`, `Téléphone : ${phone}`, `Trajet : ${journey}`,
      ].join("\n"));
      if (!sent) await notifyIncident("callback", { code: "INTERNAL" });
    });
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    after(() => notifyIncident("callback", { code: "INTERNAL" }));
    return new Response(null, { status: 503 });
  }
}
