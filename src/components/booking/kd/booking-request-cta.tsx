import Link from "next/link";

export function BookingRequestCta({ locale = "fr", href, tone = "light" }: { locale?: "fr" | "en"; href?: string; tone?: "light" | "dark" }) {
  const en = locale === "en";
  return (
    <div className="kd-booking-request-cta">
      <Link className={`kd-btn kd-btn--${tone === "dark" ? "gold" : "primary"}`} href={href ?? (en ? "/en/book" : "/reserver")}>
        {en ? "Book my driver" : "Réserver mon chauffeur"}
      </Link>
      <p className="kd-field-hint">{en ? "No obligation: approve the price before confirming." : "Sans engagement : vous validez le prix avant de confirmer"}</p>
    </div>
  );
}
