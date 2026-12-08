import Link from "next/link";
import { Breadcrumb } from "@/app/design-preview/breadcrumb";
import { SceneImage } from "@/app/design-preview/scene-image";
import { FooterSection, ReassuranceList, SiteNav } from "@/app/design-preview/sections";
import { TrustBadge } from "@/app/design-preview/trust-badge";
import type { LocalPageContent } from "@/app/design-preview/local-page-template";
import { BookingRequestCta } from "@/components/booking/kd/booking-request-cta";
import { HeroSearchForm } from "@/components/booking/kd/wizard/hero-search-form";
import { KdLearnMoreAccordion } from "@/components/kd-accordion";
import { SITE_URL } from "@/lib/seo/site";
import { skiHeading, vanCapacity, whatsappNumber, type SkiTransfer } from "./content";

const modeNames = ["Car ou navette", "Train + bus", "Voiture de location", "Chauffeur privé"];
const winterSource = "https://www.service-public.gouv.fr/particuliers/actualites/A14389";
const skiHub = { label: "Stations de ski", href: "/transfert-stations-ski-depuis-lyon" };
const skiScene = "/images/site/kdrive-transfert-station-ski-alpes.jpg";

export function SkiTransferPage({ content, transfer }: { content: LocalPageContent; transfer: SkiTransfer }) {
  const title = skiHeading(transfer.station);
  const related = [
    { href: "/transfert-aeroport", label: "Transfert aéroport Lyon-Saint-Exupéry" },
    { href: "/taxi-van-lyon", label: "Van avec chauffeur à Lyon pour vos skis" },
    ...transfer.links,
  ];
  const url = `${SITE_URL}/${content.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: title,
        url,
        serviceType: "Transfert en VTC avec chauffeur privé",
        provider: { "@id": `${SITE_URL}/#organization` },
        areaServed: `Lyon → ${transfer.station}`,
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: transfer.faq.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
  const facts = [
    ["Départ", "Lyon centre, gare Lyon Part-Dieu ou aéroport Lyon-Saint-Exupéry"],
    ["Distance", transfer.distance],
    ["Durée en hiver", transfer.winterDuration],
    ["Altitude à l’arrivée", transfer.altitude],
    ["Forfait", transfer.forfait.startsWith("{{") ? "Sur demande, prix à valider avant de confirmer." : transfer.forfait],
    ["Passagers et véhicule", vanCapacity.startsWith("{{")
      ? transfer.composition
      : `${transfer.composition} Van : ${vanCapacity}.`],
    ["Bagages et skis", transfer.equipment],
  ];
  const photo = transfer.photo ?? { src: skiScene, alt: "" };
  const learnMoreItems = content.learnMoreItems?.slice(0, 2);

  return (
    <div className="kd-signature">
      <header className="kd-signature-header kd-on-dark"><SiteNav /></header>
      <main>
        <section className="kd-signature-hero kd-on-dark">
          <SceneImage src={content.heroImage} alt="" className="kd-signature-hero-photo" priority sizes="100vw" />
          <div className="kd-container kd-signature-hero-layout">
            <div className="kd-signature-hero-copy kd-signature-hero-copy--long">
              <Breadcrumb items={[{ label: "Accueil", href: "/" }, skiHub, { label: title }]} />
              <p className="kd-eyebrow">{transfer.valley}</p>
              <h1 className="kd-h1">{title}</h1>
              <p className="kd-lead">{transfer.lead}</p>
              <TrustBadge />
            </div>
            <div className="kd-signature-booking">
              <span className="kd-signature-booking-index" aria-hidden="true">01</span>
              <HeroSearchForm tone="dark" prefillAddress={content.prefillAddress} prefillLabel={content.prefillLabel} />
            </div>
          </div>
          <div className="kd-container kd-signature-hero-footer" aria-hidden="true">
            <span>Transfert ski</span><span>Gare Part-Dieu</span><span>Aéroport Lyon-Saint-Exupéry</span>
          </div>
        </section>

        <section className="kd-section kd-signature-intro kd-on-cream">
          <div className="kd-container kd-signature-editorial-grid">
            <div className="kd-signature-intro-aside">
              <SceneImage src={photo.src} alt={photo.alt} className="kd-signature-intro-photo" sizes="(max-width: 760px) 1px, 34vw" />
              <div className="kd-signature-section-marker"><span aria-hidden="true">02</span><p className="kd-eyebrow">Informations pratiques</p></div>
            </div>
            <div className="kd-signature-editorial-copy">
              <h2 className="kd-h2">Votre trajet en bref</h2>
              <ul className="kd-signature-editorial-list">
                {facts.map(([label, value]) => <li key={label}><strong>{label}</strong> · {value}</li>)}
              </ul>
            </div>
          </div>
        </section>

        <section className="kd-section kd-signature-paired kd-on-white">
          <div className="kd-container">
            <div className="kd-signature-inline-head">
              <h2 className="kd-h2">Navette, train ou chauffeur privé : que choisir ?</h2>
            </div>
            <div className="kd-signature-paired-grid">
              {transfer.modes.map((body, index) => (
                <article className="kd-signature-paired-item" key={modeNames[index]}>
                  <h3 className="kd-h3">{modeNames[index]}</h3>
                  <p className="kd-body">{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="kd-section kd-signature-places kd-on-cream">
          <div className="kd-container">
            <div className="kd-signature-inline-head">
              <h2 className="kd-h2">Comment se déroule votre transfert</h2>
            </div>
            <div className="kd-signature-places-grid">
              {transfer.journey.map(({ title, body }, index) => (
                <article key={title}>
                  <span className="kd-signature-place-index" aria-hidden="true">0{index + 1}</span>
                  <h3 className="kd-h3">{title}</h3>
                  <p className="kd-body">{body}</p>
                </article>
              ))}
            </div>
            <p className="kd-body">
              Du 1<sup>er</sup> novembre au 31 mars, dans les zones signalées, la règle pour un véhicule léger est de disposer de quatre pneus 3PMSF ou de chaînes ou chaussettes adaptées à au moins deux roues motrices. Demandez à Kdrive de confirmer avant le départ l’équipement du véhicule affecté et les conditions du trajet.{" "}
              <a className="kd-card-link" href={winterSource}>Règles d’équipement hivernal</a>
            </p>
          </div>
        </section>

        <section className="kd-section kd-signature-feature kd-on-white">
          <div className="kd-container kd-stack">
            <div className="kd-signature-inline-head">
              <h2 className="kd-h2">Retour du samedi : éviter les bouchons</h2>
            </div>
            <div className="kd-signature-columns">
              {transfer.saturday.map((paragraph) => <p className="kd-body" key={paragraph}>{paragraph}</p>)}
            </div>
          </div>
        </section>

        <section className="kd-section kd-signature-faq kd-on-white">
          <div className="kd-container kd-signature-faq-grid">
            <div className="kd-signature-faq-heading">
              <span className="kd-signature-large-index" aria-hidden="true">04</span>
              <h2 className="kd-h2">Questions fréquentes</h2>
            </div>
            <div className="kd-signature-accordion">
              {transfer.faq.map(({ q, a }) => (
                <details className="kd-faq-item" key={q}>
                  <summary className="kd-h4"><h3 className="kd-h4">{q}</h3></summary>
                  <p className="kd-body">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {!!learnMoreItems?.length && (
          <section className="kd-section kd-signature-learn-more kd-on-cream">
            <div className="kd-container kd-signature-faq-grid">
              <div className="kd-signature-faq-heading">
                <p className="kd-eyebrow">En savoir plus</p>
                <h2 className="kd-h2">{content.learnMoreTitle}</h2>
              </div>
              <div className="kd-signature-accordion"><KdLearnMoreAccordion items={learnMoreItems} /></div>
            </div>
          </section>
        )}

        <section className="kd-section kd-section--compact kd-on-cream">
          <div className="kd-container kd-signature-navigation-grid">
            <div className="kd-signature-links-group">
              <p className="kd-eyebrow">Trajets et véhicules</p>
              <ul className="kd-signature-links">
                {related.map(({ href, label }) => <li key={href}><Link href={href}>{label}<span aria-hidden="true">↗</span></Link></li>)}
              </ul>
            </div>
            <div className="kd-signature-links-group">
              <p className="kd-eyebrow">Préparer la route</p>
              <ul className="kd-signature-links">
                {transfer.sources.map(({ href, label }) => <li key={href}><a href={href}>{label}<span aria-hidden="true">↗</span></a></li>)}
              </ul>
            </div>
          </div>
        </section>

        <section id="reserver" className="kd-section kd-signature-cta kd-on-dark">
          <div className="kd-container kd-signature-cta-grid">
            <div className="kd-cta">
              <p className="kd-eyebrow">Réservation</p>
              <h2 className="kd-h2">Réservez votre chauffeur pour {transfer.place}</h2>
              <BookingRequestCta tone="dark" />
              <p className="kd-body">
                <a className="kd-btn kd-btn--ghost-dark" href="tel:+33688863419">Appeler</a>
                {/^\d{8,15}$/.test(whatsappNumber) && (
                  <a className="kd-btn kd-btn--ghost-dark" href={`https://wa.me/${whatsappNumber}`}>WhatsApp</a>
                )}
              </p>
            </div>
            <ReassuranceList />
          </div>
        </section>
      </main>
      <FooterSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    </div>
  );
}
