import "server-only";
import type { RouteRequest, RouteResult } from "@/domain/maps/route";
import type { MapsProvider } from "./maps-provider";
import { RouteProviderError } from "@/domain/booking/incident";

type GoogleRoute = { distanceMeters?: number; duration?: string; polyline?: { encodedPolyline?: string } };

function waypoint(value: RouteRequest["pickup"]) {
  if (value.placeId) return { placeId: value.placeId };
  if (value.latitude !== null && value.longitude !== null) {
    return { location: { latLng: { latitude: value.latitude, longitude: value.longitude } } };
  }
  return { address: value.address };
}

export class GoogleRoutesProvider implements MapsProvider {
  async calculateRoute(request: RouteRequest): Promise<RouteResult> {
    const started = Date.now();
    const fail = (code: RouteProviderError["code"], status?: number) => new RouteProviderError(code, status, Date.now() - started);
    const apiKey = process.env.GOOGLE_MAPS_SERVER_API_KEY;
    if (!apiKey) throw fail("ROUTE_NOT_CONFIGURED");
    if (process.env.VERCEL_ENV === "preview" && process.env.BOOKING_FORCE_FAIL === "1") throw fail("ROUTE_PROVIDER_DENIED", 403);
    const signal = AbortSignal.timeout(8_000);
    const options: RequestInit = {
      method: "POST",
      signal,
      headers: {
        "content-type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask": "routes.distanceMeters,routes.duration,routes.polyline.encodedPolyline",
      },
      body: JSON.stringify({
        origin: waypoint(request.pickup),
        destination: waypoint(request.destination),
        travelMode: "DRIVE",
        routingPreference: "TRAFFIC_UNAWARE",
        languageCode: "fr-FR",
        units: "METRIC",
      }),
      cache: "no-store",
    };
    let response: Response;
    try {
      try {
        response = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", options);
      } catch (error) {
        if (signal.aborted || !(error instanceof TypeError)) throw error;
        response = await fetch("https://routes.googleapis.com/directions/v2:computeRoutes", options);
      }
    } catch {
      throw fail(signal.aborted ? "TIMEOUT" : "ROUTE_NETWORK");
    }
    if (!response.ok) {
      throw fail(response.status === 401 || response.status === 403 ? "ROUTE_PROVIDER_DENIED" :
        response.status === 400 || response.status === 404 ? "ROUTE_NOT_FOUND" : "ROUTE_PROVIDER_ERROR", response.status);
    }
    const data = await response.json().catch(() => { throw fail(signal.aborted ? "TIMEOUT" : "ROUTE_PROVIDER_ERROR", response.status); }) as { routes?: GoogleRoute[] };
    const route = data.routes?.[0];
    const seconds = Number.parseFloat(route?.duration ?? "");
    if (!route?.distanceMeters || !Number.isFinite(seconds) || seconds < 1) throw fail("ROUTE_NOT_FOUND", response.status);
    return {
      distanceMeters: route.distanceMeters,
      durationSeconds: Math.round(seconds),
      encodedPolyline: route.polyline?.encodedPolyline ?? null,
    };
  }
}
