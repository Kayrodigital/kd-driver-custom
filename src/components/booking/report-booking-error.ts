"use client";

import { trackEvent } from "@/lib/analytics/gtag";
import { bookingIncidentCodes } from "@/domain/booking/incident";

export function reportBookingError(value: unknown, notify = true) {
  const code = bookingIncidentCodes.find(code => code === value) ?? "INTERNAL";
  trackEvent("booking_error", { code });
  if (notify) void fetch("/api/monitoring/client-error", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ code }),
    keepalive: true,
  }).catch(() => undefined);
}
