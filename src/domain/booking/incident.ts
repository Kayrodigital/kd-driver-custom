export const bookingIncidentCodes = [
  "ROUTE_PROVIDER_DENIED", "ROUTE_NOT_FOUND", "TIMEOUT", "ROUTE_NETWORK",
  "ROUTE_PROVIDER_ERROR", "ROUTE_NOT_CONFIGURED", "PLACES_UNAVAILABLE", "INTERNAL",
] as const;
export type BookingIncidentCode = typeof bookingIncidentCodes[number];

export class RouteProviderError extends Error {
  constructor(
    public readonly code: BookingIncidentCode,
    public readonly googleStatus?: number,
    public readonly durationMs = 0,
  ) {
    super(code);
  }
}
