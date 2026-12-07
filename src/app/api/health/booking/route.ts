import { timingSafeEqual } from "node:crypto";
import { after, NextResponse } from "next/server";
import { RouteProviderError } from "@/domain/booking/incident";
import { GoogleRoutesProvider } from "@/infrastructure/maps/google-routes-provider";
import { notifyIncident, notifyMapsRecovery } from "@/infrastructure/notifications/booking-alerts";

const address = (address: string) => ({ address, latitude: null, longitude: null, placeId: null, source: "manual" as const });
const options = { headers: { "cache-control": "no-store" } };

async function checkRoutes() {
  try {
    await new GoogleRoutesProvider().calculateRoute({
      pickup: address("Gare Lyon Part-Dieu, Lyon"),
      destination: address("Aéroport Lyon-Saint-Exupéry, Colombier-Saugnieu"),
    });
    return { ok: true as const };
  } catch (error) {
    return error instanceof RouteProviderError
      ? { ok: false as const, code: error.code, googleStatus: error.googleStatus, durationMs: error.durationMs }
      : { ok: false as const, code: "INTERNAL" as const };
  }
}

async function checkPlaces() {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const started = Date.now();
  const fallback = () => ({ ok: false as const, code: "PLACES_UNAVAILABLE" as const, durationMs: Date.now() - started });
  if (!key) return fallback();
  try {
    const response = await fetch("https://places.googleapis.com/v1/places:autocomplete", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "X-Goog-Api-Key": key,
        "X-Goog-FieldMask": "suggestions.placePrediction.placeId",
        Referer: "https://www.kdrive-vtc-lyon.fr/",
      },
      body: JSON.stringify({ input: "Gare Lyon Part-Dieu", languageCode: "fr", includedRegionCodes: ["fr"] }),
      cache: "no-store",
      signal: AbortSignal.timeout(8_000),
    });
    if (!response.ok) return { ...fallback(), googleStatus: response.status };
    const data = await response.json() as { suggestions?: { placePrediction?: { placeId?: string } }[] };
    return data.suggestions?.some(item => item.placePrediction?.placeId) ? { ok: true as const } : fallback();
  } catch {
    return fallback();
  }
}

export async function GET(request: Request) {
  const secret = process.env.HEALTHCHECK_SECRET;
  if (!secret) return NextResponse.json({ ok: false }, { ...options, status: 503 });
  const actual = Buffer.from(request.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return NextResponse.json({ ok: false }, { ...options, status: 401 });
  }
  const started = Date.now();
  const [routes, places] = await Promise.all([checkRoutes(), checkPlaces()]);
  if (!routes.ok) after(() => notifyIncident("routes", routes));
  if (!places.ok) after(() => notifyIncident("places", places));
  const checks = { routes, places };
  const failed = Object.entries(checks).filter(([, result]) => !result.ok).map(([name]) => name);
  if (!failed.length) after(() => notifyMapsRecovery(["routes", "places"]));
  return NextResponse.json({ ok: !failed.length, failed, checks, durationMs: Date.now() - started }, { ...options, status: failed.length ? 503 : 200 });
}
