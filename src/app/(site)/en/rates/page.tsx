import { BookingRequestCta } from "@/components/booking/kd/booking-request-cta";
import { BookingWizard } from "@/components/booking/kd/wizard/booking-wizard";
import { SceneImage } from "@/app/design-preview/scene-image";
import { EnglishContactCta, EnglishFooter, EnglishSiteNav } from "@/app/design-preview/en/english-site-components";
import { vehicleCatalog } from "@/domain/pricing/vehicle-catalog";
import { getEnglishVehicleBenefit, getEnglishVehicleLabel } from "@/content/en/vehicle-copy";
import { buildMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildMetadata({
  title: "Your price before you confirm | KDRIVE",
  description: "KDRIVE reviews your itinerary and confirms the private driver fare before your journey in Lyon or beyond.",
  path: "/en/rates",
  locale: "en_GB",
  languages: { en: "/en/rates", fr: "/tarifs", "x-default": "/tarifs" },
});

export default function EnglishRatesPage() {
  return (
    <div lang="en">
      <header className="kd-on-dark" style={{ borderBottom: "1px solid var(--kd-line-on-dark)" }}><EnglishSiteNav /></header>
      <section className="kd-hero kd-hero--a kd-on-dark">
        <SceneImage src="/images/site/kdrive-berline-autoroute-lyon.webp" alt="Private driver journey from Lyon" className="kd-hero-photo" priority sizes="100vw" />
        <div className="kd-container kd-hero-inner" style={{ gridTemplateColumns: "1fr" }}>
          <div className="kd-hero-copy">
            <p className="kd-eyebrow">Journey request</p>
            <h1 className="kd-h1">Your price before you confirm</h1>
            <p className="kd-lead">Enter your journey details and travel date. Your booking is confirmed after you agree to the price.</p>
          </div>
        </div>
      </section>
      <section id="reserver" className="kd-section kd-on-white" aria-label="Request a price">
        <div className="kd-container"><BookingWizard locale="en" /></div>
      </section>
      <section className="kd-section kd-on-cream">
        <div className="kd-container">
          <div className="kd-section-head"><h2 className="kd-h2">Choose your vehicle</h2></div>
          <div className="kd-grid-3">
            {vehicleCatalog.map((vehicle) => (
              <div key={vehicle.slug} className="kd-card">
                <h3 className="kd-h3">{getEnglishVehicleLabel(vehicle)}</h3>
                <p className="kd-body">{getEnglishVehicleBenefit(vehicle)}</p>
                <p className="kd-body">Up to {vehicle.passengers} passengers and {vehicle.luggage} bags.</p>
                <BookingRequestCta locale="en" href="#reserver" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="kd-section kd-on-white"><div className="kd-container kd-grid-3"><div className="kd-card kd-card--flat"><h2 className="kd-h4">Airport and station transfers</h2><p className="kd-body">The fare reflects pickup details, time, destination, passengers and luggage.</p></div><div className="kd-card kd-card--flat"><h2 className="kd-h4">Hourly service</h2><p className="kd-body">A quotation is prepared according to the duration, programme and selected vehicle.</p></div><div className="kd-card kd-card--flat"><h2 className="kd-h4">Long-distance journeys</h2><p className="kd-body">Every journey beyond Lyon is quoted individually before confirmation.</p></div></div></section>
      <EnglishContactCta title="Request your personalised fare" />
      <EnglishFooter />
    </div>
  );
}
