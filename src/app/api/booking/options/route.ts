import { NextResponse, after } from "next/server";
import { z } from "zod";
import { routeRequestSchema } from "@/domain/maps/route";
import { GoogleRoutesProvider } from "@/infrastructure/maps/google-routes-provider";
import { RouteProviderError } from "@/domain/booking/incident";
import { notifyIncident } from "@/infrastructure/notifications/booking-alerts";

const schema = routeRequestSchema.extend({ isAirportTrip: z.boolean().default(false) });

/**
 * Retourne uniquement le trajet (distance, durée, tracé) — jamais de tarif :
 * le client public ne voit plus de prix (cf. sprint "nouveau parcours sans
 * prix"). Le calcul tarifaire reste un outil interne (fiche réservation
 * admin et /admin/calculateur), jamais exposé par cette route publique.
 */
export async function POST(request: Request) {
  try {
    const input = schema.parse(await request.json().catch(() => null));
    const route = await new GoogleRoutesProvider().calculateRoute(input);
    return NextResponse.json({ route });
  } catch (error) {
    if (error instanceof z.ZodError) return NextResponse.json({ code: "INVALID_INPUT", error: "Trajet invalide." }, { status: 400 });
    const incident = error instanceof RouteProviderError
      ? { code: error.code, googleStatus: error.googleStatus, durationMs: error.durationMs }
      : { code: "INTERNAL" as const };
    after(() => notifyIncident("routes", incident));
    const status = incident.code === "ROUTE_NOT_FOUND" ? 422 : incident.code === "TIMEOUT" ? 504 : 503;
    return NextResponse.json({ code: incident.code, error: "Calcul d’itinéraire indisponible." }, { status });
  }
}
