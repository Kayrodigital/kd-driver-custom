"use client";

import { useEffect, useRef, useState } from "react";
import type { AddressValue } from "@/domain/booking/address";
import { popularDestinations } from "@/domain/booking/popular-destinations";
import {
  createAutocompleteSession,
  fetchAddressSuggestions,
  GoogleMapsConsentRequiredError,
  type PlacePrediction,
} from "@/infrastructure/maps/google-maps-loader";
import { CONSENT_CHANGE_EVENT, GOOGLE_MAPS_SERVICE, requestServiceConsent } from "@/lib/privacy/consent";
import { useCurrentLocation } from "./use-current-location";
import { reportBookingError } from "./report-booking-error";

function suggestionIcon(types: string[]): string {
  if (types.includes("airport")) return "✈";
  if (types.includes("train_station") || types.includes("transit_station")) return "🚆";
  return "📍";
}

export function AddressAutocomplete({ label, value, onChange, allowGeolocation = false, showPopularDestinations = false, locale = "fr" }: { label: string; value: AddressValue; onChange(value: AddressValue): void; allowGeolocation?: boolean; showPopularDestinations?: boolean; locale?: "fr" | "en" }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const onChangeRef = useRef(onChange);
  const sessionRef = useRef<unknown>(null);
  const requestIdRef = useRef(0);
  const [suggestions, setSuggestions] = useState<PlacePrediction[]>([]);
  const [open, setOpen] = useState(false);
  const [loadError, setLoadError] = useState("");
  const [highlighted, setHighlighted] = useState(0);
  const [detected, setDetected] = useState<AddressValue | null>(null);
  const [mapsConsentVersion, setMapsConsentVersion] = useState(0);
  const [mapsConsentRequired, setMapsConsentRequired] = useState(false);
  const location = useCurrentLocation();
  useEffect(() => { onChangeRef.current = onChange; }, [onChange]);

  useEffect(() => {
    function onConsentChange(event: Event) {
      const detail = (event as CustomEvent<{ service: string }>).detail;
      if (detail?.service === GOOGLE_MAPS_SERVICE) setMapsConsentVersion((version) => version + 1);
    }
    window.addEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
    return () => window.removeEventListener(CONSENT_CHANGE_EVENT, onConsentChange);
  }, []);

  useEffect(() => {
    const query = value.address.trim();
    if (value.source !== "manual" || query.length < 2) { requestIdRef.current += 1; return; }
    const requestId = ++requestIdRef.current;
    const timeout = setTimeout(async () => {
      try {
        if (!sessionRef.current) sessionRef.current = await createAutocompleteSession();
        const results = await fetchAddressSuggestions(query, sessionRef.current);
        if (requestIdRef.current !== requestId) return;
        setSuggestions(results);
        setOpen(results.length > 0);
        setHighlighted(0);
        setLoadError("");
      } catch (error) {
        if (requestIdRef.current !== requestId) return;
        const consentRequired = error instanceof GoogleMapsConsentRequiredError;
        if (!consentRequired) reportBookingError("PLACES_UNAVAILABLE");
        setSuggestions([]);
        setOpen(false);
        setMapsConsentRequired(consentRequired);
        setLoadError(consentRequired
          ? (locale === "en" ? "Google address suggestions require your consent. Manual entry remains available." : "Les suggestions Google nécessitent votre accord. La saisie manuelle reste disponible.")
          : (locale === "en" ? "Enter the full address and we will check it for you." : "Saisissez l’adresse complète, nous la vérifions pour vous."));
      }
    }, 220);
    return () => clearTimeout(timeout);
  }, [value.address, value.source, locale, mapsConsentVersion]);

  useEffect(() => {
    function onPointerDown(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  async function selectSuggestion(prediction: PlacePrediction) {
    setOpen(false);
    setSuggestions([]);
    sessionRef.current = null;
    try {
      const place = prediction.toPlace();
      await place.fetchFields({ fields: ["id", "formattedAddress", "location"] });
      if (!place.formattedAddress || !place.location) return;
      onChangeRef.current({ address: place.formattedAddress, latitude: place.location.lat(), longitude: place.location.lng(), placeId: place.id ?? null, source: "autocomplete", accuracyMeters: null });
    } catch (error) {
      if (!(error instanceof GoogleMapsConsentRequiredError)) reportBookingError("PLACES_UNAVAILABLE");
      setLoadError(locale === "en" ? "Enter the full address and we will check it for you." : "Saisissez l’adresse complète, nous la vérifions pour vous.");
    }
  }

  function selectPopularDestination(destination: (typeof popularDestinations)[number]) {
    setOpen(false);
    setDetected(null);
    onChangeRef.current(destination.address);
  }

  const query = value.address.trim();
  const showingPopular = showPopularDestinations && query.length < 2 && suggestions.length === 0;
  const activeCount = showingPopular ? popularDestinations.length : suggestions.length;

  function onKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (!open || activeCount === 0) return;
    if (event.key === "ArrowDown") { event.preventDefault(); setHighlighted((index) => (index + 1) % activeCount); }
    else if (event.key === "ArrowUp") { event.preventDefault(); setHighlighted((index) => (index - 1 + activeCount) % activeCount); }
    else if (event.key === "Enter") {
      event.preventDefault();
      if (showingPopular) selectPopularDestination(popularDestinations[highlighted]);
      else void selectSuggestion(suggestions[highlighted]);
    } else if (event.key === "Escape") { setOpen(false); }
  }

  async function locate() {
    const result = await location.locate();
    if (!result) return;
    setDetected(result);
  }

  return (
    <div className="address-field" ref={containerRef}>
      <label htmlFor={`address-${label}`}>{label}</label>
      <div className="address-control">
        <span className="address-icon" aria-hidden="true">🔍</span>
        <input
          id={`address-${label}`}
          ref={inputRef}
          aria-label={label}
          value={value.address}
          autoComplete="off"
          role="combobox"
          aria-expanded={open}
          aria-controls={`address-listbox-${label}`}
          onChange={(event) => {
            setDetected(null);
            if (event.target.value.trim().length < 2) { setOpen(false); setSuggestions([]); }
            onChange({ address: event.target.value, latitude: null, longitude: null, placeId: null, source: "manual", accuracyMeters: null });
          }}
          onFocus={() => { if (suggestions.length > 0 || (showPopularDestinations && query.length < 2)) { setHighlighted(0); setOpen(true); } }}
          onKeyDown={onKeyDown}
        />
        {allowGeolocation && <button type="button" className="locate-icon" onClick={locate} disabled={location.loading} aria-label={locale === "en" ? "Use my current location" : "Utiliser ma position actuelle"}>⌖</button>}
      </div>
      {open && showingPopular && (
        <ul className="address-suggestions" id={`address-listbox-${label}`} role="listbox">
          <li className="address-suggestions-heading" aria-hidden="true">{locale === "en" ? "Popular destinations" : "Destinations populaires"}</li>
          {popularDestinations.map((destination, index) => (
            <li key={destination.label} role="option" aria-selected={index === highlighted}>
              <button type="button" className={index === highlighted ? "is-highlighted" : ""} onMouseEnter={() => setHighlighted(index)} onClick={() => selectPopularDestination(destination)}>
                <span className="suggestion-icon" aria-hidden="true">{destination.icon}</span>
                <span className="suggestion-text">
                  <b>{destination.label}</b>
                  <small>{destination.secondary}</small>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {open && !showingPopular && suggestions.length > 0 && (
        <ul className="address-suggestions" id={`address-listbox-${label}`} role="listbox">
          {suggestions.map((prediction, index) => (
            <li key={prediction.placeId} role="option" aria-selected={index === highlighted}>
              <button type="button" className={index === highlighted ? "is-highlighted" : ""} onMouseEnter={() => setHighlighted(index)} onClick={() => void selectSuggestion(prediction)}>
                <span className="suggestion-icon" aria-hidden="true">{suggestionIcon(prediction.types)}</span>
                <span className="suggestion-text">
                  <b>{prediction.mainText?.text ?? prediction.text.text}</b>
                  {prediction.secondaryText?.text && <small>{prediction.secondaryText.text}</small>}
                </span>
              </button>
            </li>
          ))}
          <li className="address-suggestions-footer" aria-hidden="true">{locale === "en" ? "Results provided by Google" : "Résultats fournis par Google"}</li>
        </ul>
      )}
      {allowGeolocation && <button type="button" className="locate-mobile" onClick={locate} disabled={location.loading}>📍 {location.loading ? (locale === "en" ? "Locating…" : "Localisation…") : (locale === "en" ? "Use my current location" : "Utiliser ma position actuelle")}</button>}
      {detected && <div className="location-confirm" role="status"><span>{locale === "en" ? "Detected address" : "Adresse détectée"} : {detected.address}</span><button type="button" onClick={() => { onChange(detected); setDetected(null); }}>{locale === "en" ? "Confirm this address" : "Confirmer cette adresse"}</button></div>}
      {location.error && <p className="field-error" role="alert">{location.error}</p>}
      {loadError && <p className="kd-field-hint" role="status">{loadError}</p>}
      {mapsConsentRequired && (
        <button
          type="button"
          className="kd-consent-action"
          onClick={() => {
            requestServiceConsent(GOOGLE_MAPS_SERVICE);
            setMapsConsentRequired(false);
            setLoadError("");
          }}
        >
          {locale === "en" ? "Enable Google address suggestions" : "Activer les suggestions Google"}
        </button>
      )}
    </div>
  );
}
