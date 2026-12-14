import { LocalPageTemplate } from "@/app/design-preview/local-page-template";
import { localPages } from "@/app/design-preview/local-pages-content";
import { buildMetadata } from "@/lib/seo/page-metadata";

export const metadata = buildMetadata({
  title: "VTC Lyon Part-Dieu : chauffeur privé à la gare | KDRIVE",
  description: "Votre chauffeur vous attend à l'arrivée du train à Lyon Part-Dieu. Transfert vers l'aéroport Saint-Exupéry ou le centre. Prix validé avant la course.",
  path: "/vtc-lyon-part-dieu",
});

export default function VtcLyonPartDieuPage() {
  const content = localPages.find((page) => page.slug === "vtc-lyon-part-dieu")!;
  return <LocalPageTemplate content={content} framed={false} />;
}
