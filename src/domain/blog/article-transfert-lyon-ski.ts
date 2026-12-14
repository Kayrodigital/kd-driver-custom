import type { BlogArticle } from "./types";

export const skiTransferArticle: BlogArticle = {
  slug: "transfert-lyon-stations-ski-vtc",
  categorySlug: "guides-vtc",
  title: "Transfert Lyon – stations de ski en VTC : guide de l'hiver",
  metaDescription: "Lyon → Courchevel, Val Thorens, Tignes, Chamonix… Organisez votre transfert en VTC vers les stations : loi Montagne, samedis chargés, bagages et skis.",
  h1: "Lyon → stations de ski en VTC : comment organiser son transfert cet hiver",
  excerpt: "Comparez les options pour rejoindre les Alpes depuis Lyon et préparez votre transfert avec vos bagages et votre matériel de ski.",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  status: "permanent",
  heroImage: "/images/site/kdrive-transfert-station-ski-alpes.jpg",
  heroImageAlt: "Paysage enneigé des Alpes françaises",
  schemaType: "Article",
  inlineBookingCta: false,
  body: [
    {
      type: "paragraph",
      text: "Une semaine de ski commence bien avant la première descente. Depuis Lyon, il faut rejoindre la station avec les valises, les skis et parfois les enfants, souvent un samedi où toute la région prend la même route. Bien organisé, ce trajet devient un moment de repos. Mal anticipé, il peut coûter une demi-journée de vacances.",
    },
    { type: "heading", text: "Les solutions pour monter en station depuis Lyon", level: 3 },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "La voiture personnelle." },
        " C'est la solution la plus libre, mais elle demande d'être bien équipé, de conduire plusieurs heures sur des routes de montagne, puis de trouver où se garer en station. Le conducteur, lui, arrive fatigué.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Le train puis le car." },
        " Le train mène jusqu'aux gares des vallées, puis un car ou une navette prend le relais jusqu'à la station. C'est une option pratique pour un voyageur léger, plus compliquée avec des skis, plusieurs valises et des enfants, à cause des correspondances.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Le transfert privé en VTC." },
        " Un chauffeur vous prend à votre domicile, à votre hôtel, à la gare Part-Dieu ou à l'aéroport Lyon-Saint-Exupéry, et vous dépose à votre hébergement en station. Pas de correspondance, pas de bagages à porter d'un quai à l'autre, pas de voiture à garer.",
      ],
    },
    { type: "heading", text: "Pourquoi choisir un VTC pour aller au ski", level: 3 },
    {
      type: "richList",
      items: [
        [{ type: "strong", text: "Du porte-à-porte." }, " Vous partez de chez vous et arrivez devant votre résidence, sans changement."],
        [{ type: "strong", text: "Un véhicule adapté au groupe." }, " Pour une famille ou une bande d'amis, un ", { type: "link", text: "van avec chauffeur", href: "https://www.kdrive-vtc-lyon.fr/taxi-van-lyon" }, " accueille jusqu'à 7 passagers et 7 bagages."],
        [{ type: "strong", text: "Le matériel de ski pris en compte." }, " Signalez vos skis et votre matériel à la réservation : KDRIVE confirme avant le départ que tout tient dans le véhicule choisi."],
        [{ type: "strong", text: "Un prix connu à l'avance." }, " Chez KDRIVE, le tarif est calculé sur la distance réelle et confirmé avant votre départ."],
        [{ type: "strong", text: "Du repos pour tout le monde." }, " Personne ne conduit : les vacances commencent dès la sortie de Lyon."],
      ],
    },
    { type: "heading", text: "Les stations desservies au départ de Lyon", level: 3 },
    {
      type: "richParagraph",
      content: [
        "KDRIVE organise des ",
        { type: "link", text: "transferts vers les stations de ski depuis Lyon", href: "https://www.kdrive-vtc-lyon.fr/transfert-stations-ski-depuis-lyon" },
        " dans les grands domaines des Alpes :",
      ],
    },
    {
      type: "table",
      headers: [
        "Secteur",
        "Stations",
      ],
      rows: [
        ["Les 3 Vallées (Tarentaise)", [{ type: "link", text: "Courchevel", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-courchevel" }, ", ", { type: "link", text: "Méribel", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-meribel" }, ", ", { type: "link", text: "Val Thorens", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-val-thorens" }, ", ", { type: "link", text: "Les Menuires", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-les-menuires" }]],
        ["Haute-Tarentaise", [{ type: "link", text: "Les Arcs", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-les-arcs" }, ", ", { type: "link", text: "La Plagne", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-la-plagne" }, ", ", { type: "link", text: "Tignes", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-tignes" }, ", ", { type: "link", text: "Val d'Isère", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-val-disere" }]],
        ["Oisans (Isère)", [{ type: "link", text: "Les Deux Alpes", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-les-deux-alpes" }, ", ", { type: "link", text: "Alpe d'Huez", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-alpe-dhuez" }]],
        ["Mont-Blanc (Haute-Savoie)", [{ type: "link", text: "Chamonix", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-chamonix" }, ", ", { type: "link", text: "Megève", href: "https://www.kdrive-vtc-lyon.fr/transfert-lyon-megeve" }]],
      ],
    },
    {
      type: "paragraph",
      text: "Votre station n'est pas dans la liste ? Indiquez-la à la réservation : le trajet est étudié et confirmé avec vous.",
    },
    { type: "heading", text: "Bien préparer son trajet vers la montagne", level: 3 },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "La loi Montagne." },
        " Du 1er novembre au 31 mars, les véhicules qui circulent dans les communes de montagne concernées doivent avoir des pneus hiver ou des chaînes ou chaussettes à neige à bord. Avec un transfert privé, cette question n'est plus la vôtre : c'est au transporteur de partir équipé.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Les samedis de vacances." },
        " Pendant les vacances d'hiver, le samedi concentre les départs et les retours. Les axes vers la Tarentaise, comme l'A43 et la RN90, sont souvent saturés. Bison Futé conseille régulièrement de décaler ses horaires ces jours-là : consultez ses prévisions sur ",
        { type: "link", text: "bison-fute.gouv.fr", href: "https://www.bison-fute.gouv.fr" },
        " avant de fixer votre heure de départ.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "La météo." },
        " La neige peut ralentir la circulation ou fermer temporairement une route. Aucun transporteur ne peut garantir les conditions de route à l'avance. Gardez de la marge, surtout si vous avez un train ou un avion à prendre au retour.",
      ],
    },
    { type: "heading", text: "Nos conseils pour un transfert réussi", level: 3 },
    {
      type: "richList",
      ordered: true,
      items: [
        [{ type: "strong", text: "Réservez tôt." }, " Les week-ends de vacances scolaires sont les plus demandés."],
        [{ type: "strong", text: "Annoncez tout votre matériel :" }, " skis, snowboards, chaussures, poussette, siège enfant. Le véhicule est choisi en fonction."],
        [{ type: "strong", text: "Donnez l'adresse exacte de votre hébergement en station," }, " pas seulement le nom de la station."],
        [{ type: "strong", text: "Pensez au retour en même temps que l'aller." }, " Si vous reprenez un avion à Lyon-Saint-Exupéry, prévoyez une large marge le samedi."],
      ],
    },
    { type: "heading", text: "Questions fréquentes", level: 3 },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Peut-on partir de l'aéroport Lyon-Saint-Exupéry directement vers la station ?" },
      ],
    },
    {
      type: "paragraph",
      text: "Oui. Le chauffeur vous prend à l'aéroport, à la gare Part-Dieu, à votre hôtel ou à votre domicile, puis vous conduit jusqu'à votre hébergement.",
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Mes skis et mes valises tiendront-ils dans le véhicule ?" },
      ],
    },
    {
      type: "paragraph",
      text: "Indiquez tout votre matériel à la réservation. KDRIVE choisit le véhicule en conséquence et confirme avant le départ que tout tient. Pour un groupe, le van accueille jusqu'à 7 passagers et 7 bagages.",
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Combien coûte un transfert Lyon → station de ski ?" },
      ],
    },
    {
      type: "paragraph",
      text: "Le tarif dépend de la station, de la distance réelle et du véhicule. Il est confirmé avec vous avant le départ.",
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Faut-il réserver longtemps à l'avance ?" },
      ],
    },
    {
      type: "paragraph",
      text: "Pour les samedis des vacances scolaires, réservez dès que vos dates sont fixées : ce sont les jours les plus demandés.",
    },
    { type: "heading", text: "Réservez votre transfert vers la montagne", level: 3 },
    {
      type: "richParagraph",
      content: [
        "Cet hiver, laissez la route à un chauffeur et commencez vos vacances dès Lyon. Découvrez nos ",
        { type: "link", text: "transferts vers les stations de ski", href: "https://www.kdrive-vtc-lyon.fr/transfert-stations-ski-depuis-lyon" },
        ", puis ",
        { type: "link", text: "réservez votre chauffeur", href: "https://www.kdrive-vtc-lyon.fr/reserver" },
        " en indiquant votre station, vos dates et votre matériel.",
      ],
    },
  ],
  internalLinks: [],
};
