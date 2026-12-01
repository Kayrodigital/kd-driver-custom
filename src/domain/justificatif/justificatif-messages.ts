import { formatDateTimeParis } from "@/lib/format-date";
import { formatEuros } from "@/domain/pricing/money";

function formatPickupAt(iso: string): string {
  return formatDateTimeParis(iso, { dateStyle: "long", timeStyle: "short" });
}

export type BookingReceivedInput = {
  publicReference: string;
  pickupAddress: string;
  destinationAddress: string;
  pickupAt: string;
};

/**
 * booking_received : demande reçue, aucun tarif ni chauffeur annoncé comme
 * confirmé — le nouveau parcours ne calcule plus de prix côté public
 * La réservation est confirmée après accord du client sur le prix.
 */
export function buildBookingReceivedMessage(input: BookingReceivedInput): string {
  return (
    `Bonjour, votre demande KDRIVE ${input.publicReference} a bien été reçue : ` +
    `${input.pickupAddress} → ${input.destinationAddress}, le ${formatPickupAt(input.pickupAt)}. ` +
    "Nous vous appelons pour vous annoncer votre prix. Votre réservation est confirmée après votre accord sur le prix."
  );
}

export type BookingConfirmedInput = {
  publicReference: string;
  pickupAt: string;
  confirmedPriceCents: number;
  justificatifUrl: string;
};

/**
 * booking_confirmed : tarif confirmé, chauffeur affecté. Le message inclut
 * le lien vers le justificatif — jamais les coordonnées complètes du
 * chauffeur en clair ici (elles sont dans le justificatif lui-même).
 */
export function buildBookingConfirmedMessage(input: BookingConfirmedInput, { includePrice = true } = {}): string {
  return (
    `Bonjour, votre course KDRIVE ${input.publicReference} est confirmée pour le ${formatPickupAt(input.pickupAt)}. ` +
    (includePrice ? `Tarif confirmé : ${formatEuros(input.confirmedPriceCents)}. ` : "") +
    `Votre justificatif de réservation : ${input.justificatifUrl}`
  );
}
