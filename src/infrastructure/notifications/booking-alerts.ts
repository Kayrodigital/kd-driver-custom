import "server-only";
import { getBrevoSmtpCredentials, sendBrevoSmtp } from "./brevo-smtp";
import { createAdminClient } from "@/infrastructure/supabase/admin-client";
import type { BookingIncidentCode } from "@/domain/booking/incident";

type Incident = { code: BookingIncidentCode; googleStatus?: number; durationMs?: number };
type IncidentKind = "routes" | "places" | "reservation" | "callback";
const incidentKey = (kind: IncidentKind) => `${process.env.VERCEL_ENV === "preview" ? "preview" : "production"}:${kind}`;

export async function sendOperationalEmail(to: string | undefined, subject: string, textContent: string) {
  const { BREVO_API_KEY, BREVO_FROM_EMAIL, BREVO_FROM_NAME } = process.env;
  if (!BREVO_FROM_EMAIL || !to) return false;
  const smtp = getBrevoSmtpCredentials();
  if (smtp) {
    const result = await sendBrevoSmtp(smtp, {
      fromEmail: BREVO_FROM_EMAIL,
      fromName: BREVO_FROM_NAME ?? "KDRIVE",
      toEmail: to,
      subject,
      textContent,
    }, 8_000);
    return result.outcome === "success";
  }
  if (!BREVO_API_KEY) return false;
  const response = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "content-type": "application/json", "api-key": BREVO_API_KEY },
    body: JSON.stringify({ sender: { email: BREVO_FROM_EMAIL, name: BREVO_FROM_NAME ?? "KDRIVE" }, to: [{ email: to }], subject, textContent }),
    signal: AbortSignal.timeout(8_000),
  }).catch(() => null);
  return response?.ok ?? false;
}

async function deliver(subject: string, message: string) {
  const { TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, ALERT_EMAIL } = process.env;
  const result = await Promise.all([
    TELEGRAM_BOT_TOKEN && TELEGRAM_CHAT_ID
      ? fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
          method: "POST", headers: { "content-type": "application/json" },
          body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: message, link_preview_options: { is_disabled: true } }),
          signal: AbortSignal.timeout(8_000),
        }).then(response => response.ok).catch(() => false)
      : false,
    sendOperationalEmail(ALERT_EMAIL, subject, message),
  ]);
  if (!result[0] || !result[1]) console.warn("booking_alert_delivery", { telegram: result[0], email: result[1] });
}

export async function notifyIncident(kind: IncidentKind, incident: Incident) {
  const at = new Date();
  console.error("booking_incident", { kind, ...incident, at: at.toISOString() });
  try {
    const { data: claimed, error } = await createAdminClient().rpc("claim_booking_incident", { incident_kind: incidentKey(kind) });
    if (error) throw new Error("Incident store unavailable");
    if (!claimed) return;
    const action = kind === "routes" ? "Vérifier la clé serveur et Routes API dans Google Cloud."
      : kind === "places" ? "Vérifier la clé navigateur, Places API et les domaines autorisés."
      : "Vérifier Supabase et les journaux de la route.";
    const subject = `KDRIVE · incident réservation (${kind})`;
    await deliver(subject, [
      subject, `Code : ${incident.code}`, `HTTP Google : ${incident.googleStatus ?? "non disponible"}`,
      `Heure : ${at.toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}`, action,
      process.env.BOOKING_LOGS_URL ?? "https://vercel.com/kayro-digital/kd-driver-custom/logs",
    ].join("\n"));
  } catch {
    console.warn("booking_incident_store_unavailable", { kind });
  }
}

export async function notifyMapsRecovery(checks: ("routes" | "places")[]) {
  if (!checks.length) return;
  try {
    const { data, error } = await createAdminClient().from("booking_incidents").update({ active: false })
      .in("kind", checks.map(incidentKey)).eq("active", true).select("kind");
    if (error) throw new Error("Incident store unavailable");
    if (data.length) await deliver("✅ Réservation rétablie", `✅ Réservation rétablie — Google Routes et Places répondent de nouveau. ${new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" })}`);
  } catch {
    console.warn("booking_recovery_store_unavailable");
  }
}
