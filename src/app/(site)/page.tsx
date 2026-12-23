import { HeroSearchForm } from "@/components/booking/kd/wizard/hero-search-form";
import { BookingFallback } from "@/components/booking/kd/booking-fallback";
import { SceneImage } from "@/app/design-preview/scene-image";
import { TrustBadge } from "@/app/design-preview/trust-badge";
import { ReviewsSection } from "@/app/design-preview/reviews-section";
import {
  AdvantagesSection,
  AirportSection,
  CommercialMessageSection,
  CorporateSection,
  CtaSection,
  FooterSection,
  ImmediateRideSection,
  MobilityFlowSection,
  ServicesSection,
  SiteNav,
  UpcomingEventsSection,
  VehiclesSection,
  ZonesSection,
} from "@/app/design-preview/sections";

import { buildMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildMetadata({
  title: "VTC Lyon – Chauffeur privé aéroport et gares | KDRIVE",
  description: "Chauffeur privé VTC à Lyon : aéroport Saint-Exupéry, gares Part-Dieu et Perrache, entreprises. Suivi de vol ou de train, prix validé avant la course.",
  path: "/",
  languages: { fr: "/", en: "/en", "x-default": "/" },
});

export default function HomePage() {
  return (
    <>
      <header className="kd-on-dark" style={{ borderBottom: "1px solid var(--kd-line-on-dark)" }}><SiteNav /></header>

      <section className="kd-hero kd-hero--b kd-on-dark">
        <SceneImage src="/images/site/kdrive-dirigeant-hotel-business-lyon.webp" alt="" className="kd-hero-photo" priority sizes="100vw" />
        <div className="kd-container kd-hero-inner">
          <div className="kd-hero-copy">
            <p className="kd-eyebrow">Chauffeur privé · Lyon</p>
            <h1 className="kd-h1">VTC à Lyon : votre chauffeur privé, sans compromis.</h1>
            <p className="kd-lead">Aéroport, gares, rendez-vous professionnels, salons : réservez en quelques instants, KDRIVE confirme la disponibilité et le tarif.</p>
          </div>
          <div className="kd-hero-form-card">
            <HeroSearchForm tone="dark" />
            <BookingFallback dark />
          </div>
          <p className="kd-hero-reassurance">
            <span className="kd-hero-reassurance-item">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              Prix à valider avant confirmation
            </span>
            <span className="kd-hero-reassurance-item">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 11l4-4 4 3 3-3 4 4" /><path d="M3 11l3 5 4 2 5-2 3-5" /></svg>
              Confirmation humaine
            </span>
            <span className="kd-hero-reassurance-item">
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
              Contact direct
            </span>
          </p>
          <TrustBadge />
        </div>
      </section>

      <CommercialMessageSection />
      <ServicesSection />
      <AdvantagesSection />
      <VehiclesSection />
      <ReviewsSection />
      <ImmediateRideSection />
      <AirportSection />
      <MobilityFlowSection />
      <CorporateSection />
      <ZonesSection />
      <UpcomingEventsSection />
      <CtaSection />
      <FooterSection />
    </>
  );
}
