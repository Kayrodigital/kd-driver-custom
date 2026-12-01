import { TarifsPage } from "@/app/design-preview/other-pages-templates";
import { buildMetadata } from "@/lib/seo/page-metadata";
import { learnMoreBySlug } from "@/content/en-savoir-plus";

export const metadata = buildMetadata({
  title: "Votre prix avant de confirmer | KDRIVE",
  description: "Indiquez votre trajet et choisissez votre catégorie. Vous validez le prix avant de confirmer votre réservation KDRIVE.",
  path: "/tarifs",
  languages: { fr: "/tarifs", en: "/en/rates", "x-default": "/tarifs" },
});

export default function Tarifs() {
  const learnMore = learnMoreBySlug.tarifs;
  return <TarifsPage framed={false} learnMoreTitle={learnMore.title} learnMoreItems={learnMore.items} />;
}
