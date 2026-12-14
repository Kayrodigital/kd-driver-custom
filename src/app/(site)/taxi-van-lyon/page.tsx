import { TaxiVanLyonPage } from "@/app/design-preview/taxi-pages-templates";
import { buildMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildMetadata({
  title: "Taxi van Lyon 7 places : VTC groupes et bagages | KDRIVE",
  description: "Van Mercedes Classe V avec chauffeur à Lyon : jusqu'à 7 passagers et 7 valises. Aéroport, gares, mariages, séminaires. Prix confirmé avant la course.",
  path: "/taxi-van-lyon",
});

export default function Page() {
  return <TaxiVanLyonPage />;
}
