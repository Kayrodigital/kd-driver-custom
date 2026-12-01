import { GareHubPage } from "@/app/design-preview/gare-hub-template";
import { buildMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildMetadata({
  title: "Transfert gares de Lyon : Part-Dieu et Perrache | KDRIVE",
  description: "Chauffeur privé pour vos transferts vers les gares de Lyon Part-Dieu et Perrache, sur réservation. Vous validez le prix avant de confirmer votre réservation.",
  path: "/transfert-gare",
  languages: { fr: "/transfert-gare", en: "/en/train-station-transfer", "x-default": "/transfert-gare" },
});

export default function TransfertGarePage() {
  return <GareHubPage framed={false} />;
}
