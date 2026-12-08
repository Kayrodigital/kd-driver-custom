import Link from "next/link";
import { SceneImage } from "@/app/design-preview/scene-image";

type HomeService = {
  title: string;
  body: string;
  image: string;
  href: string;
  alt?: string;
  linkLabel: string;
};

const services: HomeService[] = [
  { title: "Transferts aéroports", body: "Lyon-Saint-Exupéry et autres aéroports : prise en charge préparée à l’avance.", image: "/images/site/kdrive-transfert-aeroport-lyon-saint-exupery.webp", href: "/transfert-aeroport", linkLabel: "Transfert aéroport Lyon-Saint-Exupéry" },
  { title: "Transferts gares", body: "Part-Dieu, Perrache et autres gares, sur réservation.", image: "/images/site/kdrive-transfert-gare-lyon-part-dieu.webp", href: "/transfert-gare", linkLabel: "Transferts VTC vers Part-Dieu et Perrache" },
  { title: "Déplacements professionnels", body: "Rendez-vous, équipes en déplacement : ponctualité et discrétion à chaque étape.", image: "/images/service-affaires.jpg", href: "/chauffeur-entreprise", linkLabel: "Chauffeur privé pour vos déplacements professionnels" },
  { title: "Transferts hôtels & destinations privées", body: "Un chauffeur dédié pour vos arrivées, départs et déplacements sur mesure.", image: "/images/kd-driver-transfert-hotel-lyon.webp", href: "/mise-a-disposition", alt: "Chauffeur prenant en charge les bagages d’une voyageuse pour un transfert hôtel à Lyon", linkLabel: "Chauffeur à disposition pour vos transferts privés" },
  { title: "Événements & sorties", body: "Soirées, événements privés ou professionnels : réservez votre trajet en ligne.", image: "/images/kd-driver-evenements-sorties-lyon.webp", href: "/reserver", alt: "Chauffeur accueillant un couple pour une sortie en soirée à Lyon", linkLabel: "Réserver un chauffeur pour un événement" },
  { title: "Transport de groupes", body: "Familles, groupes et bagages nombreux : la catégorie Van s’adapte à vos besoins.", image: "/images/vehicle-van.jpg", href: "/vehicules", linkLabel: "Voir les véhicules pour un trajet en groupe" },
  { title: "Course immédiate", body: "Besoin d’un chauffeur maintenant ? Appelez-nous directement.", image: "/images/site/kdrive-berline-autoroute-lyon.webp", href: "/#course-immediate", linkLabel: "Trouver un chauffeur pour une course immédiate" },
];


export function HomeServicesSection() {
  return (
    <section id="services" className="kd-section kd-on-cream">
      <div className="kd-container">
        <div className="kd-section-head">
          <p className="kd-eyebrow">Services</p>
          <h2 className="kd-h2">Un chauffeur privé pour chaque déplacement</h2>
        </div>
        <p className="kd-body" style={{ marginBottom: "var(--kd-space-4)" }}>
          <Link className="kd-card-link" href="/transfert-stations-ski-depuis-lyon">
            Transferts vers les stations de ski <span aria-hidden="true">→</span>
          </Link>
        </p>
        <div className="kd-services-grid">
          {services.map((service) => (
            <Link key={service.title} href={service.href} className="kd-card kd-card--hover kd-service-card">
              <SceneImage src={service.image} alt={service.alt ?? service.title} className="kd-service-image" sizes="(max-width: 680px) 100vw, (max-width: 1080px) 50vw, 33vw" />
              <h3 className="kd-h4">{service.title}</h3>
              <p className="kd-body">{service.body}</p>
              <span className="kd-card-link">{service.linkLabel} <span aria-hidden="true">→</span></span>
            </Link>
          ))}
        </div>
        <p className="kd-body" style={{ marginTop: "var(--kd-space-4)" }}>
          Vous partez plus loin ? Découvrez nos <Link href="/longues-distances">trajets longue distance</Link> ou
          réservez un <Link href="/transfert-gare">transfert gare</Link>.
          Pour un départ ou une arrivée à Part-Dieu, consultez notre <Link href="/blog/reservation-chauffeur-vtc-gare-lyon">guide de réservation VTC à Lyon Part-Dieu</Link>.
        </p>
      </div>
    </section>
  );
}
