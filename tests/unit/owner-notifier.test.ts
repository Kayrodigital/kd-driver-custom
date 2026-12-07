import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BrevoOwnerNotifier, type NewBookingEmailPayload } from "@/infrastructure/notifications/owner-notifier";

const smtp = vi.hoisted(() => ({ sendMail: vi.fn(), close: vi.fn(), createTransport: vi.fn() }));
vi.mock("nodemailer", () => ({ createTransport: smtp.createTransport }));

const payload: NewBookingEmailPayload = {
  reservationId: "11111111-1111-1111-1111-111111111111",
  reference: "KD-20260801-TEST0001",
  createdAt: "2026-08-01T10:00:00.000Z",
  customerName: "Client Test",
  customerPhone: "+33600000000",
  customerEmail: null,
  pickupAddress: "10 rue de Lyon, 69000 Lyon",
  destinationAddress: "Aéroport Lyon Saint-Exupéry",
  pickupAt: "2026-08-03T10:00:00+02:00",
  distanceMeters: 10_000,
  durationSeconds: 1_200,
  vehicleLabel: "Berline",
  passengers: 2,
  luggage: 1,
  optionsSummary: "",
  estimatedPriceLabel: "27,50 €",
  confirmedPriceLabel: null,
  status: "new",
};

const originalEnv = { ...process.env };

function setBrevoEnv() {
  process.env.BREVO_API_KEY = "fake-key";
  process.env.BREVO_FROM_EMAIL = "contact@kdrive-vtc-lyon.fr";
  process.env.BREVO_FROM_NAME = "KDRIVE";
  process.env.BREVO_OWNER_EMAIL = "owner@kdrive-vtc-lyon.fr";
  process.env.NEXT_PUBLIC_APP_URL = "https://kdrive-vtc-lyon.fr";
}

describe("BrevoOwnerNotifier", () => {
  beforeEach(() => {
    process.env = { ...originalEnv };
    delete process.env.BREVO_SMTP_USER;
    delete process.env.BREVO_SMTP_KEY;
    smtp.sendMail.mockReset();
    smtp.close.mockReset();
    smtp.createTransport.mockReset().mockReturnValue(smtp);
  });
  afterEach(() => {
    process.env = { ...originalEnv };
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it("retourne skipped si une variable Brevo manque", async () => {
    delete process.env.BREVO_OWNER_EMAIL;
    const notifier = new BrevoOwnerNotifier();
    const result = await notifier.notifyNewBooking(payload);
    expect(result).toEqual({ outcome: "skipped", errorCode: "not_configured" });
  });

  it("retourne success quand Brevo répond 200 avec un messageId", async () => {
    setBrevoEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ messageId: "abc" }), { status: 201 })));
    const notifier = new BrevoOwnerNotifier();
    const result = await notifier.notifyNewBooking(payload);
    expect(result).toEqual({ outcome: "success" });
  });

  it("retourne failed/http_error quand Brevo répond une erreur HTTP", async () => {
    setBrevoEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad request", { status: 400 })));
    const notifier = new BrevoOwnerNotifier();
    const result = await notifier.notifyNewBooking(payload);
    expect(result).toEqual({ outcome: "failed", errorCode: "http_error" });
  });

  it("retourne failed/invalid_response si la réponse ne contient pas messageId", async () => {
    setBrevoEnv();
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ unexpected: true }), { status: 200 })));
    const notifier = new BrevoOwnerNotifier();
    const result = await notifier.notifyNewBooking(payload);
    expect(result).toEqual({ outcome: "failed", errorCode: "invalid_response" });
  });

  it("retourne failed/timeout après 5 secondes sans réponse", async () => {
    setBrevoEnv();
    vi.useFakeTimers();
    vi.stubGlobal(
      "fetch",
      vi.fn((_url: string, options: RequestInit) => {
        return new Promise((_resolve, reject) => {
          options.signal?.addEventListener("abort", () => {
            const error = new Error("aborted");
            error.name = "AbortError";
            reject(error);
          });
        });
      }),
    );
    const notifier = new BrevoOwnerNotifier();
    const promise = notifier.notifyNewBooking(payload);
    await vi.advanceTimersByTimeAsync(5_000);
    const result = await promise;
    expect(result).toEqual({ outcome: "failed", errorCode: "timeout" });
  });

  it("utilise le relais SMTP chiffré sans appeler l’API quand les identifiants SMTP sont configurés", async () => {
    setBrevoEnv();
    process.env.BREVO_SMTP_USER = "test@smtp-brevo.com";
    process.env.BREVO_SMTP_KEY = "test-smtp-key";
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    smtp.sendMail.mockResolvedValue({ accepted: ["owner@kdrive-vtc-lyon.fr"] });

    await expect(new BrevoOwnerNotifier().notifyNewBooking(payload)).resolves.toEqual({ outcome: "success" });
    expect(smtp.createTransport).toHaveBeenCalledWith(expect.objectContaining({
      host: "smtp-relay.brevo.com",
      port: 465,
      secure: true,
    }));
    expect(smtp.sendMail).toHaveBeenCalledWith(expect.objectContaining({
      to: { name: "", address: "owner@kdrive-vtc-lyon.fr" },
      subject: "Nouvelle réservation KDRIVE — KD-20260801-TEST0001",
    }));
    expect(smtp.close).toHaveBeenCalledOnce();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("ne tente pas un second envoi par l’API après un échec SMTP", async () => {
    setBrevoEnv();
    process.env.BREVO_SMTP_USER = "test@smtp-brevo.com";
    process.env.BREVO_SMTP_KEY = "test-smtp-key";
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    smtp.sendMail.mockRejectedValue(new Error("Relay unavailable"));

    await expect(new BrevoOwnerNotifier().notifyNewBooking(payload)).resolves.toEqual({
      outcome: "failed",
      errorCode: "smtp_error",
    });
    expect(smtp.close).toHaveBeenCalledOnce();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("n'expose jamais la clé API dans les logs en cas d'échec", async () => {
    setBrevoEnv();
    const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("bad request", { status: 500 })));
    const notifier = new BrevoOwnerNotifier();
    await notifier.notifyNewBooking(payload);
    const loggedText = errorSpy.mock.calls.flat().join(" ");
    expect(loggedText).not.toContain("fake-key");
    errorSpy.mockRestore();
  });
});
