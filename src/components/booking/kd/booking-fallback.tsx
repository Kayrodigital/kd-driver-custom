"use client";

import { useState, type FormEvent } from "react";
import { trackEvent } from "@/lib/analytics/gtag";

export function BookingFallback({ dark = false }: { dark?: boolean }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  // TODO_CLIENT : renseigner uniquement le numéro WhatsApp validé, en format international.
  const whatsapp = process.env.NEXT_PUBLIC_KD_BOOKING_WHATSAPP?.replace(/^\+/, "");
  const validWhatsApp = whatsapp && /^[1-9]\d{6,14}$/.test(whatsapp);

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending" || status === "sent") return;
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const response = await fetch("/api/booking/callback", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name: form.get("name"), phone: form.get("phone"), journey: form.get("journey") }),
        signal: AbortSignal.timeout(12_000),
      });
      if (!response.ok) throw new Error();
      trackEvent("callback_request");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="kd-stack" style={{ marginTop: 16 }}>
      <div className="kd-actions">
        <a className={`kd-btn ${dark ? "kd-btn--ghost-dark" : "kd-btn--outline"}`} data-analytics-event="phone_click" href="tel:+33688863419">Appeler</a>
        {validWhatsApp && <a className={`kd-btn ${dark ? "kd-btn--ghost-dark" : "kd-btn--outline"}`} href={`https://wa.me/${whatsapp}`} onClick={() => trackEvent("whatsapp_click")}>WhatsApp</a>}
      </div>
      <details>
        <summary className="kd-more-toggle">Être rappelé</summary>
        <form className="kd-stack" onSubmit={send} style={{ marginTop: 12 }}>
          <label className="kd-field"><span className="kd-field-label">Nom</span><input className="kd-input" autoComplete="name" name="name" required minLength={2} maxLength={80} /></label>
          <label className="kd-field"><span className="kd-field-label">Téléphone</span><input className="kd-input" autoComplete="tel" name="phone" type="tel" required minLength={6} maxLength={30} /></label>
          <label className="kd-field"><span className="kd-field-label">Votre trajet</span><textarea className="kd-input" name="journey" required minLength={5} maxLength={600} /></label>
          <button type="submit" className="kd-btn kd-btn--gold" disabled={status === "sending" || status === "sent"}>Envoyer ma demande de rappel</button>
          {status === "sent" && <p className="kd-field-hint" role="status">Votre demande de rappel a été reçue.</p>}
          {status === "error" && <p className="kd-field-hint" role="alert">La demande n’a pas pu être envoyée. Vous pouvez nous appeler.</p>}
        </form>
      </details>
    </div>
  );
}
