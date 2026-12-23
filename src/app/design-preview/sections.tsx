import Image from "next/image";
import Link from "next/link";
import { BookingRequestCta } from "@/components/booking/kd/booking-request-cta";
import { MobileNavTrigger } from "./mobile-nav-trigger";
import { NavDropdown } from "./nav-dropdown";
import { SceneImage } from "./scene-image";
import { ArticleCard } from "./blog-cards";
import { upcomingArticles } from "@/domain/blog/registry";
import { vehicleCatalog, VEHICLE_EXAMPLES_DISCLAIMER } from "@/domain/pricing/vehicle-catalog";
import { ManageCookiesLink } from "@/components/privacy/manage-cookies-link";

const serviceNavItems = [
  { label: "Taxi à Lyon", href: "/taxi-lyon" },
  { label: "Transfert aéroport", href: "/transfert-aeroport" },
  { label: "Transfert gare", href: "/transfert-gare" },
  { label: "Chauffeur privé entreprise", href: "/chauffeur-entreprise" },
  { label: "Mise à disposition", href: "/mise-a-disposition" },
  { label: "Longues distances", href: "/longues-distances" },
];

const infoNavItems = [
  { label: "À propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
  { label: "FAQ", href: "/faq" },
  { label: "Blog", href: "/blog" },
];

type HomeService = {
  title: string;
  body: string;
  image: string;
  href: string;
  alt?: string;
};

const services: HomeService[] = [
  { title: "Transferts aéroports", body: "Lyon-Saint-Exupéry et autres aéroports : prise en charge préparée à l’avance.", image: "/images/site/kdrive-transfert-aeroport-lyon-saint-exupery.webp", href: "/transfert-aeroport" },
  { title: "Transferts gares", body: "Part-Dieu, Perrache et autres gares, sur réservation.", image: "/images/site/kdrive-transfert-gare-lyon-part-dieu.webp", href: "/transfert-gare" },
  { title: "Déplacements professionnels", body: "Rendez-vous, équipes en déplacement : ponctualité et discrétion à chaque étape.", image: "/images/service-affaires.jpg", href: "/chauffeur-entreprise" },
  { title: "Transferts hôtels & destinations privées", body: "Un chauffeur dédié pour vos arrivées, départs et déplacements sur mesure.", image: "/images/kd-driver-transfert-hotel-lyon.webp", href: "/mise-a-disposition", alt: "Chauffeur prenant en charge les bagages d’une voyageuse pour un transfert hôtel à Lyon" },
  { title: "Événements & sorties", body: "Soirées, événements privés ou professionnels : réservez votre trajet en ligne.", image: "/images/kd-driver-evenements-sorties-lyon.webp", href: "/reserver", alt: "Chauffeur accueillant un couple pour une sortie en soirée à Lyon" },
  { title: "Transport de groupes", body: "Familles, groupes et bagages nombreux : la catégorie Van s’adapte à vos besoins.", image: "/images/vehicle-van.jpg", href: "/taxi-van-lyon" },
  { title: "Course immédiate", body: "Besoin d’un chauffeur maintenant ? Appelez-nous directement.", image: "/images/site/kdrive-berline-autoroute-lyon.webp", href: "/#course-immediate" },
];

const advantages = [
  { num: "01", title: "Chauffeurs locaux", body: "Une équipe basée à Lyon, à l’écoute de vos habitudes de déplacement." },
  { num: "02", title: "Prix à valider avant confirmation", body: "KDRIVE étudie votre trajet et vous propose un prix avant de confirmer la réservation." },
  { num: "03", title: "Réservation immédiate", body: "Une demande envoyée en quelques secondes, sans compte à créer." },
  { num: "04", title: "Véhicules soignés", body: "Une flotte pensée pour le confort, adaptée à chaque trajet." },
];


const zones = ["Lyon", "Villeurbanne", "Aéroport Lyon-Saint Exupéry", "Gare Part-Dieu", "Gare Perrache", "Écully", "Caluire-et-Cuire", "Vénissieux"];

export function Logo({ size = 34 }: { size?: number }) {
  return (
    <span className="kd-logo">
      <Image src="/logo-icon.png" alt="" width={size} height={size} style={{ height: size, width: "auto" }} priority />
      <span>KDRIVE</span>
    </span>
  );
}

export function SiteNav() {
  return (
    <div className="kd-container kd-nav">
      <Link href="/" aria-label="KDRIVE, accueil"><Logo /></Link>
      <ul className="kd-nav-links">
        <li><NavDropdown label="Services" items={serviceNavItems} /></li>
        <li><Link href="/vehicules">Véhicules</Link></li>
        <li><NavDropdown label="Infos" items={infoNavItems} /></li>
      </ul>
      <div className="kd-nav-actions">
        <Link className="kd-language-switch" href="/en" hrefLang="en" aria-label="View the website in English">🇬🇧 EN</Link>
        <a className="kd-btn kd-btn--sm kd-btn--ghost-dark" href="tel:+33688863419">Appeler</a>
        <Link className="kd-btn kd-btn--sm kd-btn--gold" href="/reserver">Réserver</Link>
      </div>
      <MobileNavTrigger />
    </div>
  );
}

export function ServicesSection() {
  return (
    <section id="services" className="kd-section kd-on-cream">
      <div className="kd-container">
        <div className="kd-section-head">
          <p className="kd-eyebrow">Services</p>
          <h2 className="kd-h2">Un chauffeur privé pour chaque déplacement</h2>
        </div>
        <div className="kd-services-grid">
          {services.map((service) => (
            <Link key={service.title} href={service.href} className="kd-card kd-card--hover kd-service-card">
              <SceneImage src={service.image} alt={service.alt ?? service.title} className="kd-service-image" sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw" />
              <h3 className="kd-h4">{service.title}</h3>
              <p className="kd-body">{service.body}</p>
              <span className="kd-card-link">Découvrir le service <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <p className="kd-body" style={{ marginTop: "var(--kd-space-4)" }}>
          Vous partez plus loin ? Découvrez nos <Link href="/longues-distances">trajets longue distance</Link> ou
          réservez un <Link href="/transfert-gare">transfert gare</Link>.
          Pour un départ ou une arrivée à Part-Dieu, réservez votre <Link href="/vtc-lyon-part-dieu">VTC à Lyon Part-Dieu</Link> ou
          consultez notre <Link href="/blog/reservation-chauffeur-vtc-gare-lyon">guide pratique de la gare</Link>.
        </p>
        <p className="kd-body" style={{ marginTop: "var(--kd-space-3)" }}>
          Vous cherchez un taxi ? KDRIVE est un service de VTC sur réservation : découvrez nos alternatives
          au <Link href="/taxi-gare-lyon">taxi à la gare de Lyon Part-Dieu</Link>, au <Link href="/taxi-aeroport-lyon">taxi pour l’aéroport de Lyon</Link> et
          au <Link href="/taxi-van-lyon">taxi van pour les groupes</Link>.
        </p>
      </div>
    </section>
  );
}

export function AdvantagesSection() {
  return (
    <section className="kd-section kd-on-white">
      <div className="kd-container kd-grid-2" style={{ alignItems: "center" }}>
        <SceneImage src="/images/site/kdrive-quartier-affaires-part-dieu-lyon.webp" alt="Quartier d’affaires de la Part-Dieu à Lyon" className="kd-scene--tall" sizes="(max-width: 680px) 100vw, 50vw" />
        <div className="kd-stack">
          <p className="kd-eyebrow">Pourquoi KDRIVE</p>
          <h2 className="kd-h2">L’exigence d’un service premium, l’ancrage local en plus</h2>
          <div style={{ display: "grid", gap: "var(--kd-space-4)" }}>
            {advantages.map((advantage) => (
              <div key={advantage.num} className="kd-advantage">
                <span className="kd-advantage-num">{advantage.num}</span>
                <div>
                  <h3 className="kd-h4">{advantage.title}</h3>
                  <p className="kd-body">{advantage.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function VehiclesSection() {
  return (
    <section id="vehicules" className="kd-section kd-on-cream">
      <div className="kd-container">
        <div className="kd-section-head">
          <p className="kd-eyebrow">Véhicules</p>
          <h2 className="kd-h2">Une catégorie adaptée à chaque trajet</h2>
        </div>
        <div className="kd-grid-3">
          {vehicleCatalog.map((vehicle) => (
            <article key={vehicle.slug} className="kd-card kd-card--hover kd-vehicle-card">
              <SceneImage src={vehicle.image} alt={vehicle.label} note="photo à venir" className="kd-vehicle-image" sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw" />
              <div className="kd-vehicle-meta">
                <h3 className="kd-h4">{vehicle.label}</h3>
                <small>{vehicle.examples.join(" · ")}</small>
              </div>
              <p className="kd-body">{vehicle.body}</p>
              <BookingRequestCta />
              <Link className="kd-card-link" href="/vehicules">En savoir plus <span aria-hidden="true">→</span></Link>
            </article>
          ))}
        </div>
        <p className="kd-field-hint" style={{ marginTop: "var(--kd-space-3)" }}>{VEHICLE_EXAMPLES_DISCLAIMER}</p>
      </div>
    </section>
  );
}

export function AirportSection() {
  return (
    <section className="kd-section kd-on-white">
      <div className="kd-container kd-grid-2" style={{ alignItems: "center" }}>
        <SceneImage src="/images/site/kdrive-transfert-aeroport-lyon-saint-exupery.webp" alt="Transfert aéroport Lyon-Saint-Exupéry" className="kd-scene--tall" sizes="(max-width: 680px) 100vw, 50vw" />
        <div className="kd-stack">
          <p className="kd-eyebrow">Aéroport &amp; gares</p>
          <h2 className="kd-h2">Votre chauffeur, prêt pour votre vol ou votre train</h2>
          <p className="kd-lead">Renseignez votre numéro de vol ou l’heure de votre train : KDRIVE prépare votre prise en charge et reste joignable en cas de changement.</p>
          <Link className="kd-btn kd-btn--outline" href="/transfert-aeroport">Réserver un transfert</Link>
        </div>
      </div>
    </section>
  );
}

const mobilityFlowSteps = [
  { num: "01", title: "Aéroport ou gare", body: "Lyon-Saint-Exupéry, Part-Dieu, Perrache : votre chauffeur suit votre vol ou votre train." },
  { num: "02", title: "Rendez-vous ou salon", body: "Centre de Congrès, Eurexpo, siège client : dépose au plus près de votre créneau." },
  { num: "03", title: "Hôtel ou restaurant", body: "Entre deux rendez-vous ou en soirée, un trajet supplémentaire sans nouvelle réservation." },
  { num: "04", title: "Retour gare ou aéroport", body: "Un départ calculé pour ne jamais courir après votre train ou votre vol." },
];

/**
 * Illustre la chaîne de déplacements d'une journée professionnelle type
 * (aéroport/gare → rendez-vous/salon → hôtel → retour) plutôt qu'un trajet
 * isolé — KDRIVE vend une solution de mobilité, pas une simple course.
 */
export function MobilityFlowSection() {
  return (
    <section className="kd-section kd-section--compact kd-on-cream">
      <div className="kd-container kd-grid-2" style={{ alignItems: "center" }}>
        <div className="kd-stack">
          <p className="kd-eyebrow">Mobilité professionnelle</p>
          <h2 className="kd-h2">Une journée, plusieurs étapes, un seul chauffeur</h2>
          <p className="kd-lead">KDRIVE accompagne vos déplacements du début à la fin de votre journée à Lyon, pas seulement un aller simple.</p>
          <div style={{ display: "grid", gap: "var(--kd-space-3)" }}>
            {mobilityFlowSteps.map((step) => (
              <div key={step.num} className="kd-advantage">
                <span className="kd-advantage-num">{step.num}</span>
                <div>
                  <h3 className="kd-h4" style={{ fontSize: "1.1rem" }}>{step.title}</h3>
                  <p className="kd-body">{step.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <SceneImage src="/images/site/kdrive-chauffeur-centre-congres-lyon.webp" alt="Chauffeur privé Kdrive devant le Centre de Congrès de Lyon" className="kd-scene--tall" sizes="(max-width: 680px) 100vw, 50vw" />
      </div>
    </section>
  );
}

export function CorporateSection() {
  return (
    <section id="entreprise" className="kd-section kd-on-cream">
      <div className="kd-container kd-grid-2" style={{ alignItems: "center" }}>
        <div className="kd-stack">
          <p className="kd-eyebrow">Entreprise</p>
          <h2 className="kd-h2">Des déplacements professionnels sans friction</h2>
          <p className="kd-lead">Facturation centralisée, chauffeurs dédiés, disponibilité étendue : une offre pensée pour les équipes qui se déplacent souvent.</p>
          <Link className="kd-btn kd-btn--outline" href="/chauffeur-entreprise">En savoir plus</Link>
        </div>
        <SceneImage src="/images/corporate.jpg" alt="Déplacements professionnels" note="photo à venir" className="kd-scene--tall" sizes="(max-width: 680px) 100vw, 50vw" />
      </div>
    </section>
  );
}

export function ZonesSection() {
  return (
    <section id="zones" className="kd-section kd-on-dark">
      <div className="kd-container">
        <div className="kd-section-head">
          <p className="kd-eyebrow">Zones desservies</p>
          <h2 className="kd-h2">Lyon et sa région</h2>
        </div>
        <div className="kd-zone-list">
          {zones.map((zone, index) => (
            <span key={zone} className={`kd-zone-chip${index === 0 ? " kd-zone-chip--primary" : ""}`}>{zone}</span>
          ))}
        </div>
        <p className="kd-body" style={{ marginTop: "var(--kd-space-4)" }}>
          <Link href="/zones-desservies" className="kd-card-link">Voir toutes les zones et destinations desservies <span aria-hidden="true">→</span></Link>
        </p>
      </div>
    </section>
  );
}

/**
 * Section homepage "Prochains événements à Lyon" — teaser discret vers le
 * blog (max 3 événements à venir, jamais d'événement terminé). Ne s'affiche
 * pas si aucun événement à venir n'est publié.
 */
export function UpcomingEventsSection() {
  const events = upcomingArticles().slice(0, 3);
  if (events.length === 0) return null;

  return (
    <section id="evenements" className="kd-section kd-on-cream">
      <div className="kd-container">
        <div className="kd-section-head">
          <p className="kd-eyebrow">Blog</p>
          <h2 className="kd-h2">Prochains événements à Lyon</h2>
        </div>
        <div className="kd-grid-3">
          {events.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
        <p className="kd-body" style={{ marginTop: "var(--kd-space-4)" }}>
          <Link href="/blog/evenements-lyon" className="kd-card-link">Voir tous les événements à Lyon <span aria-hidden="true">→</span></Link>
        </p>
      </div>
    </section>
  );
}

/**
 * Réassurance courte réutilisée dans les sections CTA à bloc unique
 * (densité visuelle, cf. audit Semrush) : mêmes 3 items et mêmes icônes que
 * la réassurance du hero (page.tsx), aucun texte nouveau inventé.
 */
export function ReassuranceList() {
  return (
    <ul className="kd-cta-list">
      <li>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
        Prix à valider avant confirmation
      </li>
      <li>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M3 11l4-4 4 3 3-3 4 4" /><path d="M3 11l3 5 4 2 5-2 3-5" /></svg>
        Confirmation humaine
      </li>
      <li>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4"><path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" /></svg>
        Contact direct
      </li>
    </ul>
  );
}

export function CtaSection() {
  return (
    <section id="reserver" className="kd-section kd-on-white">
      <div className="kd-container kd-cta-split">
        <div className="kd-cta">
          <p className="kd-eyebrow">Réservation</p>
          <h2 className="kd-h2">Votre chauffeur, en quelques secondes</h2>
          <p className="kd-lead">Départ, destination, date et téléphone suffisent pour envoyer votre demande.</p>
          <Link className="kd-btn kd-btn--primary" href="/reserver">Demander une réservation</Link>
          <p className="kd-field-hint" style={{ marginTop: "var(--kd-space-3)" }}>
            Après votre demande, KDRIVE vérifie la disponibilité et confirme le tarif de la course. Une question ?
            Consultez notre <Link href="/faq">FAQ</Link>.
          </p>
        </div>
        <ReassuranceList />
      </div>
    </section>
  );
}

/**
 * Message commercial haut de page : les deux façons de réserver
 * (formulaire en ligne / téléphone), sans jamais promettre de prix avant
 * l'échange téléphonique — cf. sprint "nouveau parcours sans prix".
 */
export function CommercialMessageSection() {
  return (
    <section className="kd-section kd-section--compact kd-on-cream">
      <div className="kd-container">
        <div className="kd-section-head kd-section-head--center">
          <p className="kd-eyebrow">Besoin d’un chauffeur ?</p>
          <h2 className="kd-h2">Réservez votre trajet simplement avec KDRIVE</h2>
        </div>
        <div className="kd-grid-2">
          <div className="kd-card" style={{ display: "grid", gap: 10 }}>
            <h3 className="kd-h4">Demande en ligne</h3>
            <p className="kd-body">Remplissez notre formulaire et choisissez votre catégorie de véhicule.</p>
            <Link className="kd-btn kd-btn--primary" href="/reserver">Demander un trajet</Link>
          </div>
          <div className="kd-card" style={{ display: "grid", gap: 10 }}>
            <h3 className="kd-h4">Par téléphone</h3>
            <p className="kd-body">Appelez-nous directement au 06 88 86 34 19.</p>
            <a className="kd-btn kd-btn--outline" href="tel:+33688863419">Appeler</a>
          </div>
        </div>
        <p className="kd-field-hint" style={{ marginTop: "var(--kd-space-4)", textAlign: "center" }}>
          Vous validez le prix avant de confirmer votre réservation.
        </p>
      </div>
    </section>
  );
}

/**
 * "Chauffeur disponible sous 10 minutes" n'est jamais affirmé sans réserve
 * (cf. brief) : la formulation reste conditionnelle, la disponibilité
 * dépend de la circulation et des chauffeurs déjà en course.
 */
export function ImmediateRideSection() {
  return (
    <section id="course-immediate" className="kd-section kd-on-dark">
      <div className="kd-container kd-cta">
        <p className="kd-eyebrow">Course immédiate</p>
        <h2 className="kd-h2">Besoin d’un chauffeur maintenant ?</h2>
        <p className="kd-lead">Une prise en charge rapide peut être proposée selon les disponibilités et les conditions de circulation.</p>
        <a className="kd-btn kd-btn--gold" href="tel:+33688863419" data-analytics-event="immediate_ride_phone_click">📞 Appeler KDRIVE — 06 88 86 34 19</a>
      </div>
    </section>
  );
}

export function FooterSection() {
  return (
    <footer className="kd-footer kd-on-dark">
      <div className="kd-container">
        <div className="kd-footer-grid">
          <div className="kd-footer-col">
            <Logo size={30} />
            <p className="kd-body" style={{ color: "var(--kd-muted-on-dark)", marginTop: 12 }}>Chauffeur privé premium à Lyon et dans sa région.</p>
          </div>
          <div className="kd-footer-col">
            <h4>Services</h4>
            <ul>
              <li><Link href="/taxi-lyon">Taxi à Lyon</Link></li>
              <li><Link href="/taxi-aeroport-lyon">Taxi aéroport Lyon</Link></li>
              <li><Link href="/taxi-gare-lyon">Taxi gare Lyon Part-Dieu</Link></li>
              <li><Link href="/taxi-van-lyon">Taxi van Lyon</Link></li>
              <li><Link href="/chauffeur-entreprise">Trajets d’affaires</Link></li>
              <li><Link href="/transfert-aeroport">Transfert aéroport</Link></li>
              <li><Link href="/transfert-gare">Transfert gare</Link></li>
              <li><Link href="/mise-a-disposition">Mise à disposition</Link></li>
              <li><Link href="/longues-distances">Longues distances</Link></li>
              <li><Link href="/transfert-stations-ski-depuis-lyon">Transferts stations de ski</Link></li>
              <li><Link href="/vehicules">Nos véhicules</Link></li>
            </ul>
          </div>
          <div className="kd-footer-col">
            <h4>Zones desservies</h4>
            <ul>
              <li><Link href="/zones-desservies">Toutes les zones et destinations</Link></li>
              <li><Link href="/vtc-lyon-part-dieu">VTC Lyon Part-Dieu</Link></li>
              <li><Link href="/vtc-banlieue-nord-lyon">Banlieue nord</Link></li>
              <li><Link href="/vtc-banlieue-ouest-lyon">Banlieue ouest</Link></li>
              <li><Link href="/vtc-banlieue-est-lyon">Banlieue est</Link></li>
              <li><Link href="/vtc-banlieue-sud-lyon">Banlieue sud</Link></li>
            </ul>
          </div>
          <div className="kd-footer-col">
            <h4>Entreprise</h4>
            <ul>
              <li><Link href="/a-propos">À propos</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
          <div className="kd-footer-col">
            <h4>Contact</h4>
            <ul><li>06 88 86 34 19</li><li>Lyon, France</li></ul>
          </div>
        </div>
        <div className="kd-footer-bottom">
          <span>© {new Date().getFullYear()} KDRIVE</span>
          <span><Link href="/mentions-legales">Mentions légales</Link> · <Link href="/politique-de-confidentialite">Confidentialité</Link> · <Link href="/blog">Blog</Link> · <ManageCookiesLink /></span>
        </div>
      </div>
    </footer>
  );
}
