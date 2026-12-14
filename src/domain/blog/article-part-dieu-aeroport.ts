import type { BlogArticle } from "./types";

export const partDieuAirportArticle: BlogArticle = {
  slug: "gare-part-dieu-aeroport-saint-exupery",
  categorySlug: "guides-vtc",
  title: "Part-Dieu → aéroport Lyon : Rhônexpress, taxi ou VTC ?",
  metaDescription: "Rhônexpress, taxi ou VTC entre la gare Part-Dieu et l'aéroport Lyon-Saint-Exupéry : durée, horaires, bagages, et la bonne option selon votre voyage.",
  h1: "Gare Part-Dieu → aéroport Saint-Exupéry : Rhônexpress, taxi ou VTC, que choisir ?",
  excerpt: "Comparez le Rhônexpress, le taxi et le VTC réservé pour rejoindre l’aéroport Lyon-Saint-Exupéry depuis Part-Dieu.",
  publishedAt: "2026-12-14",
  updatedAt: "2026-12-14",
  status: "permanent",
  heroImage: "/images/site/kdrive-transfert-aeroport-lyon-saint-exupery.webp",
  heroImageAlt: "Transfert en VTC KDRIVE vers l’aéroport Lyon-Saint-Exupéry",
  schemaType: "Article",
  inlineBookingCta: false,
  body: [
    {
      type: "paragraph",
      text: "Vous arrivez en train à Lyon Part-Dieu et vous avez un avion à prendre à Lyon-Saint-Exupéry ? Ou la gare est simplement votre point de départ vers l'aéroport ? Trois solutions s'offrent à vous : le Rhônexpress, le taxi et le VTC réservé à l'avance. Aucune n'est meilleure dans l'absolu. Le bon choix dépend surtout de l'heure de votre vol, de vos bagages et du nombre de personnes qui voyagent avec vous.",
    },
    { type: "heading", text: "Le trajet en bref", level: 3 },
    {
      type: "paragraph",
      text: "Par la route, la gare Part-Dieu et l'aéroport sont séparés d'une trentaine de kilomètres, soit environ une demi-heure quand la circulation est fluide. Aux heures de pointe, le périphérique et la rocade Est peuvent allonger nettement ce temps. Le Rhônexpress échappe à ces aléas : il circule sur une voie dédiée de 22 km et relie la gare à l'aéroport en moins de 30 minutes.",
    },
    { type: "heading", text: "Option 1 : le Rhônexpress, la navette ferroviaire directe", level: 3 },
    {
      type: "paragraph",
      text: "Le Rhônexpress est la ligne express qui relie Lyon Part-Dieu à l'aéroport Lyon-Saint-Exupéry. Il part du côté Villette de la gare et marque deux arrêts intermédiaires, à Vaulx-en-Velin La Soie et à Meyzieu Z.I. Il fonctionne 365 jours par an. Le premier départ de Part-Dieu a lieu à 4 h 25.",
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Ses points forts :" },
      ],
    },
    {
      type: "richList",
      items: [
        ["un temps de trajet stable, quel que soit le trafic routier ;"],
        ["des départs réguliers tout au long de la journée ;"],
        ["un départ directement depuis la gare, sans quitter le quartier."],
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Ses limites :" },
      ],
    },
    {
      type: "richList",
      items: [
        ["il faut rejoindre le quai avec ses valises, puis marcher jusqu'à son terminal à l'arrivée ;"],
        ["les horaires sont fixes : pas de départ en pleine nuit ;"],
        ["le billet est individuel, ce qui pèse vite sur le budget d'une famille ou d'un groupe ;"],
        ["la ligne peut être perturbée : en 2026, elle a connu une grève en juillet, puis une période de travaux avec des cars de remplacement."],
      ],
    },
    {
      type: "richParagraph",
      content: [
        "Pour le tarif en vigueur et les horaires du jour, consultez le site officiel ",
        { type: "link", text: "rhonexpress.fr", href: "https://www.rhonexpress.fr" },
        ".",
      ],
    },
    { type: "heading", text: "Option 2 : le taxi, sans réservation", level: 3 },
    {
      type: "richParagraph",
      content: [
        "Des taxis attendent aux stations de la gare Part-Dieu. Vous montez, vous donnez votre terminal, et le chauffeur vous dépose devant l'aérogare. La course est calculée au compteur : le prix final dépend donc du temps passé dans la circulation. Un tarif de nuit s'applique de 19 h à 7 h, ainsi que le dimanche et les jours fériés. L'aéroport publie des estimations de prix sur ",
        { type: "link", text: "sa page taxi", href: "https://www.lyonaeroports.com/services/taxi" },
        ".",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Ses points forts :" },
        " pas besoin de réserver en journée, et une prise en charge porte-à-porte.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Ses limites :" },
        " l'attente à la station peut s'allonger aux heures d'affluence, et le montant n'est connu qu'à l'arrivée.",
      ],
    },
    { type: "heading", text: "Option 3 : le VTC réservé à l'avance", level: 3 },
    {
      type: "paragraph",
      text: "Un VTC (voiture de transport avec chauffeur) se réserve avant le trajet. Vous fixez l'heure de prise en charge, le véhicule et le point de rendez-vous à la gare. Avec KDRIVE, le prix est validé avec vous avant la confirmation de la réservation : vous savez ce que vous payez avant de partir, embouteillages ou pas.",
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Ses points forts :" },
      ],
    },
    {
      type: "richList",
      items: [
        ["un chauffeur qui vous attend à l'heure prévue, sans file d'attente ;"],
        ["un véhicule adapté à vos bagages : berline pour 4 passagers et 3 bagages, ", { type: "link", text: "van avec chauffeur", href: "https://www.kdrive-vtc-lyon.fr/taxi-van-lyon" }, " pour 7 passagers et 7 bagages ;"],
        ["un siège enfant sur demande, et une facture pour les déplacements professionnels ;"],
        ["une réservation sans création de compte, avec une confirmation par un interlocuteur réel."],
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Sa limite :" },
        " il faut anticiper. Le VTC n'est pas la solution d'un départ improvisé dans les cinq minutes.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        "Pour réserver votre ",
        { type: "link", text: "VTC à la gare Part-Dieu", href: "https://www.kdrive-vtc-lyon.fr/vtc-lyon-part-dieu" },
        ", indiquez votre numéro de train : le chauffeur saura à quelle heure vous attendre.",
      ],
    },
    { type: "heading", text: "Rhônexpress, taxi ou VTC : le comparatif", level: 3 },
    {
      type: "table",
      headers: [
        "Critère",
        "Rhônexpress",
        "Taxi",
        "VTC réservé",
      ],
      rows: [
        ["Temps de trajet", "Moins de 30 min, stable", "Environ 30 min, selon le trafic", "Environ 30 min, selon le trafic"],
        ["Départ", "Quai côté Villette", "Station de taxis de la gare", "Point de rendez-vous convenu"],
        ["Horaires", "Premier départ à 4 h 25", "À toute heure, selon disponibilité", "À l'heure que vous fixez"],
        ["Prix", "Billet par personne", "Au compteur, majoré la nuit", "Validé avant la réservation"],
        ["Bagages", "Vous les portez jusqu'au quai", "Dans le coffre", "Véhicule choisi selon vos bagages"],
        ["Famille ou groupe", "Un billet par voyageur", "Selon le véhicule disponible", "Jusqu'à 7 passagers en van"],
        ["Réservation", "Non", "Non", "Oui, à l'avance"],
      ],
    },
    { type: "heading", text: "Quelle solution selon votre situation ?", level: 3 },
    {
      type: "richList",
      items: [
        [{ type: "strong", text: "Vous voyagez seul, avec un bagage cabine, en journée :" }, " le Rhônexpress est souvent le plus simple."],
        [{ type: "strong", text: "Vous êtes en famille ou en groupe, avec plusieurs valises :" }, " un VTC en van évite les billets multiples et les correspondances avec les bagages."],
        [{ type: "strong", text: "Votre vol part tôt le matin :" }, " réservez un VTC la veille, surtout si vous partez d'ailleurs que de la gare ou avant le premier Rhônexpress."],
        [{ type: "strong", text: "Vous voyagez pour le travail :" }, " le VTC vous donne un horaire garanti et une facture au nom de votre entreprise."],
        [{ type: "strong", text: "Vous n'avez rien prévu et vous êtes pressé :" }, " la station de taxis de la gare reste la solution immédiate."],
      ],
    },
    { type: "heading", text: "Nos conseils pour un départ sans stress", level: 3 },
    {
      type: "richList",
      ordered: true,
      items: [
        [{ type: "strong", text: "Gardez une marge." }, " Entre la sortie du train, le trajet et l'enregistrement, les minutes filent vite. Ne calez pas votre transfert au plus juste."],
        [{ type: "strong", text: "Vérifiez l'état du trafic Rhônexpress le jour J." }, " En cas de grève ou de travaux, prévoyez une solution de repli."],
        [{ type: "strong", text: "Notez la sortie de gare convenue avec votre chauffeur." }, " Part-Dieu est une grande gare, avec plusieurs sorties : un point de rendez-vous précis vous fait gagner du temps."],
        [{ type: "strong", text: "Communiquez votre numéro de train ou de vol à la réservation," }, " et prévenez votre chauffeur par téléphone en cas de retard."],
      ],
    },
    { type: "heading", text: "Questions fréquentes", level: 3 },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Combien de temps faut-il pour aller de Part-Dieu à l'aéroport Saint-Exupéry ?" },
        " Comptez moins de 30 minutes en Rhônexpress. Par la route, en taxi ou en VTC, le trajet prend environ une demi-heure quand la circulation est fluide, davantage aux heures de pointe.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Le Rhônexpress circule-t-il tous les jours ?" },
        { type: "break" },
        "Oui, il fonctionne 365 jours par an. Le premier départ de Part-Dieu a lieu à 4 h 25. Avant de partir, vérifiez les éventuelles perturbations sur le site officiel.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Peut-on réserver un VTC à l'avance pour aller de Part-Dieu à l'aéroport ?" },
        " Oui. Vous choisissez l'heure de prise en charge, le véhicule et le point de rendez-vous. Le prix est validé avec vous avant la confirmation.",
      ],
    },
    {
      type: "richParagraph",
      content: [
        { type: "strong", text: "Quel véhicule choisir pour cinq personnes avec des valises ?" },
        " Un van. Chez KDRIVE, le van Mercedes Classe V accueille jusqu'à 7 passagers et 7 bagages.",
      ],
    },
    { type: "heading", text: "Réservez votre trajet Part-Dieu → Saint-Exupéry", level: 3 },
    {
      type: "richParagraph",
      content: [
        "Vous préférez un départ à l'heure, un véhicule adapté à vos bagages et un prix connu avant de partir ? Découvrez notre service de ",
        { type: "link", text: "transfert vers l'aéroport Lyon-Saint-Exupéry", href: "https://www.kdrive-vtc-lyon.fr/transfert-aeroport" },
        ", puis ",
        { type: "link", text: "réservez votre chauffeur en quelques étapes", href: "https://www.kdrive-vtc-lyon.fr/reserver" },
        ", sans création de compte.",
      ],
    },
  ],
  internalLinks: [],
};
