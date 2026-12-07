"use client";

import { useEffect, useRef, useState } from "react";
import { emptyAddress, type AddressValue } from "@/domain/booking/address";
import { defaultBookingDateTime } from "@/domain/booking/booking-defaults";
import type { VehicleSlug } from "@/domain/pricing/vehicle-catalog";
import { trackEvent } from "@/lib/analytics/gtag";
import { reportBookingError } from "../../report-booking-error";

/**
 * 3 étapes (Trajet / Réservation / Coordonnées), au lieu des 5 précédentes :
 * Véhicule + Options ont été fusionnées en une seule étape "Réservation",
 * et le récapitulatif tarifaire a disparu — plus aucun prix n'est calculé
 * ni affiché côté public (cf. sprint "nouveau parcours sans prix").
 * L'étape Coordonnées porte directement l'envoi de la demande.
 */
export type WizardStep = 1 | 2 | 3;

const PREFILL_KEY = "kd-booking-prefill";

type Prefill = { pickup: AddressValue; destination: AddressValue; date: string; time: string };

export function storeSearchPrefill(data: Prefill) {
  sessionStorage.setItem(PREFILL_KEY, JSON.stringify(data));
}

function readPrefill(): Prefill | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(PREFILL_KEY);
  if (!raw) return null;
  sessionStorage.removeItem(PREFILL_KEY);
  try {
    return JSON.parse(raw) as Prefill;
  } catch {
    return null;
  }
}

function toIsoWithOffset(date: string, time: string): string | null {
  if (!date || !time) return null;
  const local = new Date(`${date}T${time}`);
  if (Number.isNaN(local.getTime())) return null;
  return local.toISOString();
}

function looksLikeAirport(value: string) { return /a[ée]roport|airport/i.test(value); }
function looksLikeStation(value: string) { return /\bgare\b|station/i.test(value); }

export function useBookingWizard(locale: "fr" | "en" = "fr") {
  // /reserver est une page statique (générée une fois au build) : la valeur
  // initiale de chaque champ doit être identique entre le HTML figé au build
  // et la première passe d'hydratation côté client, sinon React lève une
  // erreur d'hydratation (observée en production, #418) et peut désactiver
  // l'interactivité de la zone concernée. `new Date()` et sessionStorage ne
  // sont donc jamais lus dans un initializer : tout part d'un état neutre,
  // et seul un effet post-montage (strictement client) applique le préremplissage
  // ou la date/heure par défaut.
  const prefillConsumed = useRef(false);

  const [step, setStep] = useState<WizardStep>(1);

  const [firstAvailableTime, setFirstAvailableTime] = useState("");
  const [pickup, setPickup] = useState<AddressValue>(emptyAddress);
  const [destination, setDestination] = useState<AddressValue>(emptyAddress);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [searchBusy, setSearchBusy] = useState(false);
  const [searchError, setSearchError] = useState("");

  const [route, setRoute] = useState<{ distanceMeters: number; durationSeconds: number; encodedPolyline?: string | null } | null>(null);
  const [vehicleSlug, setVehicleSlug] = useState<VehicleSlug | null>(null);

  const [passengers, setPassengers] = useState(1);
  const [luggage, setLuggage] = useState(0);
  const [childSeat, setChildSeat] = useState(false);
  const [pet, setPet] = useState(false);
  const [wheelchair, setWheelchair] = useState(false);
  const [extraStop, setExtraStop] = useState("");
  const [flightNumber, setFlightNumber] = useState("");
  const [trainNumber, setTrainNumber] = useState("");
  const [forSomeoneElse, setForSomeoneElse] = useState(false);
  const [otherFirstName, setOtherFirstName] = useState("");
  const [otherPhone, setOtherPhone] = useState("");
  const [notes, setNotes] = useState("");

  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [termsAccepted, setTermsAccepted] = useState(false);

  const [submitBusy, setSubmitBusy] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [idempotencyKey] = useState(() => crypto.randomUUID());

  // Verrou synchrone (pas un useState) : un clic très rapproché (double-tap
  // mobile) peut réexécuter le handler avant que React n'ait committé le
  // re-render qui pose réellement `disabled` dans le DOM — ce ref supprime
  // cette fenêtre de course, quelle que soit la vitesse des clics.
  const submittingRef = useRef(false);

  const isAirportTrip = looksLikeAirport(pickup.address) || looksLikeAirport(destination.address);
  const isStationTrip = looksLikeStation(pickup.address) || looksLikeStation(destination.address);

  const sameAddress = pickup.address.trim().toLowerCase() === destination.address.trim().toLowerCase() && pickup.address.trim().length > 0;
  const searchValid = pickup.address.length >= 3 && destination.address.length >= 3 && Boolean(date) && Boolean(time) && !sameAddress;

  async function submitSearch(overridePickup?: AddressValue, overrideDestination?: AddressValue) {
    const searchPickup = overridePickup ?? pickup;
    const searchDestination = overrideDestination ?? destination;
    if (searchPickup.address.length < 3 || searchDestination.address.length < 3 || searchBusy) return;
    setSearchBusy(true); setSearchError("");
    try {
      const response = await fetch("/api/booking/options", {
        method: "POST",
        signal: AbortSignal.timeout(11_000),
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ pickup: searchPickup, destination: searchDestination, isAirportTrip: looksLikeAirport(searchPickup.address) || looksLikeAirport(searchDestination.address) }),
      });
      const payload = await response.json();
      if (response.status === 400) {
        setSearchError(locale === "en" ? "Please check both addresses." : "Vérifiez les deux adresses saisies.");
        return;
      }
      if (!response.ok || !payload.route) reportBookingError(payload.code);
      setRoute(response.ok ? payload.route ?? null : null);
      setStep(2);
    } catch {
      reportBookingError("ROUTE_NETWORK");
      setRoute(null);
      setStep(2);
    } finally {
      setSearchBusy(false);
    }
  }

  // Effet post-montage strictement client : applique le préremplissage venu du
  // hero (s'il existe) ou, sinon, la date/heure par défaut (jour même,
  // premier créneau après le délai minimum). Ne s'exécute qu'une fois.
  // Ces valeurs dépendent de sessionStorage et de new Date(), indisponibles
  // (ou différentes) au build de cette page statique : elles ne peuvent
  // donc pas être posées avant le montage sans provoquer une erreur
  // d'hydratation (cf. commentaire plus haut, #418 constaté en production).
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (prefillConsumed.current) return;
    prefillConsumed.current = true;
    const prefill = readPrefill();
    if (prefill) {
      setPickup(prefill.pickup);
      setDestination(prefill.destination);
      setDate(prefill.date);
      setTime(prefill.time);
      void submitSearch(prefill.pickup, prefill.destination);
      return;
    }
    const defaults = defaultBookingDateTime(new Date());
    setDate(defaults.date);
    setTime(defaults.time);
    setFirstAvailableTime(defaults.time);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function selectVehicle(slug: VehicleSlug) {
    setVehicleSlug(slug);
    trackEvent("vehicle_category_selected", { category: slug });
  }

  const reservationValid = vehicleSlug !== null;
  function confirmReservation() {
    if (!reservationValid) return;
    setStep(3);
  }

  const identificationValid = phone.trim().length >= 6 && termsAccepted;

  async function submitReservation() {
    if (submittingRef.current) return;
    const pickupAt = toIsoWithOffset(date, time);
    if (!pickupAt || !vehicleSlug || !identificationValid) return;
    submittingRef.current = true;
    setSubmitBusy(true); setSubmitError("");
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          idempotencyKey,
          pickup, destination, pickupAt,
          vehicleSlug,
          passengers, luggage,
          childSeat, pet, wheelchair,
          extraStop: extraStop || undefined,
          flightNumber: flightNumber || undefined,
          trainNumber: trainNumber || undefined,
          bookingForSomeoneElse: forSomeoneElse ? { firstName: otherFirstName, phone: otherPhone } : undefined,
          customer: { firstName: firstName || undefined, email: email || undefined, phone },
          notes,
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.code ?? "INTERNAL");
      trackEvent("booking_submit");
      sessionStorage.setItem(`reservation:${payload.reference}`, JSON.stringify(payload.summary));
      window.location.assign(locale === "en" ? `/en/booking/confirmation/${payload.reference}` : `/reservation/confirmation/${payload.reference}`);
    } catch (error) {
      reportBookingError(error instanceof Error ? error.message : "INTERNAL", false);
      setSubmitError(locale === "en" ? "Your request could not be sent. Please try again." : "La demande n’a pas pu être envoyée. Réessayez.");
      submittingRef.current = false;
      setSubmitBusy(false);
    }
  }

  return {
    step, setStep,
    pickup, setPickup, destination, setDestination, date, setDate, time, setTime,
    firstAvailableTime,
    searchBusy, searchError, searchValid, sameAddress, submitSearch,
    route, vehicleSlug, selectVehicle, reservationValid, confirmReservation,
    passengers, setPassengers, luggage, setLuggage,
    childSeat, setChildSeat, pet, setPet, wheelchair, setWheelchair,
    extraStop, setExtraStop, flightNumber, setFlightNumber, trainNumber, setTrainNumber,
    forSomeoneElse, setForSomeoneElse, otherFirstName, setOtherFirstName, otherPhone, setOtherPhone,
    notes, setNotes,
    isAirportTrip, isStationTrip,
    firstName, setFirstName, email, setEmail, phone, setPhone,
    termsAccepted, setTermsAccepted, identificationValid,
    submitBusy, submitError, submitReservation,
  };
}
