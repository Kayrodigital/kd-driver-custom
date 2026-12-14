import { partDieuAirportArticle } from "./article-part-dieu-aeroport";
import { skiTransferArticle } from "./article-transfert-lyon-ski";
import { taxiGroupArticle } from "./article-taxi-6-7-personnes";
import type { BlogArticle } from "./types";

export const blogArticlesGuidesVtc: BlogArticle[] = [
  taxiGroupArticle,
  skiTransferArticle,
  partDieuAirportArticle,
  {
    slug: "reservation-chauffeur-vtc-gare-lyon",
    categorySlug: "guides-vtc",
    title: "Arriver à Part-Dieu en train : où retrouver son chauffeur ?",
    metaDescription: "Sortie Villette ou Vivier-Merle, retard de train, bagages : le guide pratique pour retrouver votre chauffeur à la gare Lyon Part-Dieu sans perdre de temps.",
    h1: "Réserver un VTC à la gare de Lyon Part-Dieu",
    excerpt: "Préparez votre prise en charge à Lyon Part-Dieu : rendez-vous, numéro de train, retard et réservation.",
    publishedAt: "2026-10-30",
    updatedAt: "2026-12-01",
    status: "permanent",
    heroImage: "/images/blog/guides/chauffeur-vtc-gare-lyon.webp",
    heroImageAlt: "Chauffeur VTC KDRIVE accueillant une voyageuse devant une gare avec ses bagages",
    bookingCtas: true,
    body: [
      {
        type: "paragraph",
        text: "Vous arrivez en train à Lyon Part-Dieu ou vous partez de cette gare ? Pour réserver un chauffeur VTC KDRIVE, indiquez la gare exacte, l’heure prévue et l’adresse de destination. Si vous arrivez en train, ajoutez son numéro et gardez un téléphone joignable pour organiser la rencontre.",
      },
      { type: "heading", text: "Prise en charge VTC à la gare de Lyon Part-Dieu" },
      {
        type: "paragraph",
        text: "Le point de rendez-vous est confirmé avec vous avant la prise en charge. Si vous connaissez votre sortie, indiquez-la dans la demande. Si vous êtes déjà dans la gare, donnez à votre chauffeur le nom de la sortie affichée sur les panneaux et suivez le point de rencontre convenu ensemble.",
      },
      {
        type: "paragraph",
        text: "Vérifiez sur votre billet que votre train s’arrête bien à Lyon Part-Dieu. Si une autre gare est indiquée, sélectionnez cette gare dans le formulaire.",
      },
      {
        type: "paragraph",
        text: "Pour connaître le service de prise en charge proposé sur place, consultez notre page VTC Lyon Part-Dieu.",
        link: { anchor: "VTC Lyon Part-Dieu", href: "/vtc-lyon-part-dieu" },
      },
      { type: "heading", text: "Suivi du train et retard à l’arrivée" },
      {
        type: "paragraph",
        text: "Renseignez le numéro du train et son heure d’arrivée prévue. Le numéro identifie votre train, mais KDRIVE ne suit pas automatiquement les horaires ferroviaires. Si votre train est retardé, annulé ou remplacé, contactez l’équipe et transmettez le nouvel horaire connu pour vérifier comment adapter la prise en charge.",
      },
      { type: "heading", text: "Comment réserver un VTC à Lyon Part-Dieu ?" },
      {
        type: "list",
        items: [
          "Depuis la gare, indiquez Lyon Part-Dieu comme départ et l’adresse complète où vous souhaitez être déposé. Pour aller prendre un train, indiquez votre adresse de départ et la gare comme destination.",
          "Renseignez la date et l’heure souhaitée. Pour un départ en train, indiquez aussi son heure de départ dans les informations complémentaires.",
          "Précisez le nombre de passagers, de valises et les besoins particuliers, puis choisissez votre catégorie de véhicule.",
          "Laissez vos coordonnées et envoyez votre demande. Votre réservation est confirmée après votre accord sur le prix.",
        ],
      },
      { type: "heading", text: "Choisir un véhicule selon vos bagages" },
      {
        type: "paragraph",
        text: "Comparez la capacité des catégories selon le nombre de voyageurs et de bagages. Si vous voyagez en groupe ou avec plusieurs grandes valises, regardez la catégorie Van. Signalez une poussette, du matériel volumineux ou un besoin de siège enfant dans la demande pour que l’équipe puisse vérifier la configuration.",
      },
      { type: "heading", text: "Correspondance vers Perrache ou Lyon-Saint-Exupéry" },
      {
        type: "paragraph",
        text: "Pour une correspondance à Lyon Perrache, précisez cette gare comme destination et indiquez l’heure du train suivant. Pour rejoindre l’aéroport Lyon-Saint-Exupéry, renseignez l’heure de votre vol et le terminal s’il figure sur votre billet. Si vous arrivez à Perrache, sélectionnez cette gare comme point de départ.",
      },
    ],
    faq: [
      {
        q: "Où retrouver mon chauffeur VTC à Lyon Part-Dieu ?",
        a: "Le point de rencontre est convenu avec vous avant la prise en charge. Indiquez votre sortie si vous la connaissez et gardez votre téléphone joignable à l’arrivée.",
      },
      {
        q: "Mon train a du retard. Qui dois-je prévenir ?",
        a: "Prévenez KDRIVE dès que vous connaissez le nouvel horaire. Communiquez votre numéro de train et l’heure d’arrivée mise à jour pour vérifier comment adapter le rendez-vous.",
      },
      {
        q: "Puis-je réserver un VTC pour aller prendre mon train à Part-Dieu ?",
        a: "Oui. Indiquez votre adresse de départ, la gare comme destination et l’heure à laquelle vous souhaitez être déposé. Vous pouvez ajouter l’heure de départ du train dans les informations complémentaires.",
      },
      {
        q: "L’envoi de ma demande confirme-t-il la course ?",
        a: "Vous envoyez d’abord une demande de prix. Votre réservation est confirmée après votre accord sur le prix.",
      },
    ],
    internalLinks: [
      { href: "/reserver", label: "Réserver votre chauffeur VTC" },
      { href: "/transfert-gare", label: "Transfert gare à Lyon" },
      { href: "/vtc-lyon-part-dieu", label: "Chauffeur VTC à Lyon Part-Dieu" },
      { href: "/vtc-lyon-perrache", label: "Chauffeur VTC à Lyon Perrache" },
      { href: "/vehicules", label: "Découvrir les véhicules KDRIVE" },
    ],
  },
];
