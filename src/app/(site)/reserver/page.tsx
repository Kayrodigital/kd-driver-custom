import type { Metadata } from "next";
import { BookingWizard } from "@/components/booking/kd/wizard/booking-wizard";
import { BookingFallback } from "@/components/booking/kd/booking-fallback";
import { SiteNav } from "@/app/design-preview/sections";

export const metadata: Metadata = { title: "Réserver | KDRIVE", robots: { index: false, follow: true } };

export default function BookingPage() {
  return (
    <>
      <header className="kd-on-dark" style={{ borderBottom: "1px solid var(--kd-line-on-dark)" }}><SiteNav /></header>
      <main className="kd-on-cream" style={{ padding: "var(--kd-space-7) 0", minHeight: "70vh" }}>
        <div className="kd-container" style={{ maxWidth: 560 }}>
          <div className="kd-section-head kd-section-head--center">
            <p className="kd-eyebrow">Réservation</p>
            <h1 className="kd-h2">Demander une course</h1>
            <p className="kd-body">Votre réservation est confirmée après votre accord sur le prix.</p>
          </div>
          <BookingWizard />
          <BookingFallback />
        </div>
      </main>
    </>
  );
}
