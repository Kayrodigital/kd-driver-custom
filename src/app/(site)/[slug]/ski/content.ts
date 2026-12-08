type Link = { href: string; label: string };
type Section = { title: string; body: string };

export type SkiTransfer = {
  station: string;
  place: string;
  valley: string;
  description: string;
  lead: string;
  distance: string;
  winterDuration: string;
  altitude: string;
  equipment: string;
  forfait: string;
  composition: string;
  modes: [string, string, string, string];
  journey: Section[];
  saturday: string[];
  faq: { q: string; a: string }[];
  links: Link[];
  sources: Link[];
  photo?: { src: string; alt: string };
};

// TODO_CLIENT : remplacer ces jetons uniquement après accord de Karamba.
export const vanCapacity = "{{CAPACITE_VAN}}";
export const whatsappNumber = "{{WHATSAPP}}";
export const skiUpdatedAt = "2026-12-08";

export function skiTitle(station: string) {
  return `Taxi ou VTC Lyon → ${station} : durée, prix | Kdrive`;
}

export function skiHeading(station: string) {
  return `Transfert Lyon → ${station} en chauffeur privé`;
}

export const skiTransfers: Partial<Record<string, SkiTransfer>> = {
  "transfert-lyon-courchevel": {
    station: "Courchevel",
    place: "Courchevel",
    valley: "Tarentaise · Les 3 Vallées",
    description: "Lyon → Courchevel en VTC : env. 190 km, 2 h 15 à 3 h en hiver. Réservez une berline ou un van pour vos skis, avec forfait à valider.",
    lead: "De Lyon à Courchevel, comptez environ 190 km et prévoyez 2 h 15 à 3 h en hiver selon votre village, la météo et le trafic. Réservez votre chauffeur et demandez un forfait pour vos adresses exactes avant de confirmer.",
    distance: "Environ 190 km depuis Lyon centre, selon le village",
    winterDuration: "Repère de 2 h 15 à 3 h hors gros bouchons, selon le secteur",
    altitude: "Le Praz vers 1 300 m, Courchevel 1850 vers 1 850 m",
    equipment: "Déclarez les housses rigides ou les skis longs dès la demande. Leur longueur et le nombre de valises déterminent la place restante.",
    forfait: "{{FORFAIT_COURCHEVEL}}", // TODO_CLIENT
    composition: "Une berline peut convenir avec peu de matériel. Pour un groupe qui apporte son équipement, demandez un van et faites valider la place disponible.",
    // TODO_PHOTO : visuel réel du véhicule à Courchevel, avec village identifié.
    modes: [
      "Un car peut être intéressant si son départ coïncide avec votre arrivée à Lyon et si son arrêt dessert votre village. Vérifiez le plan de la ligne : descendre à Courchevel 1850 quand le chalet est au Praz ajoute une liaison. Regardez aussi la politique des housses et l’heure du dernier départ avant de choisir cette option.",
      "Prenez le train vers Moûtiers, puis cherchez un bus pour le niveau de Courchevel où vous logez. C’est une solution utile si les deux horaires s’enchaînent. Les bagages passent toutefois du train au bus, puis éventuellement à une navette de station. Prévoyez du temps pour quitter le quai avec les enfants et les skis.",
      "La location donne de la liberté pour circuler entre les secteurs ou repartir en milieu de séjour. Comparez les conditions du loueur pour le matériel d’hiver, le stationnement et les heures de restitution à Lyon. Demandez aussi à la résidence si le garage accepte le gabarit du véhicule choisi, surtout avec un coffre de toit.",
      "Un VTC réservé à l’avance relie votre point de départ au village que vous indiquez. C’est pratique avec des bagages encombrants, une arrivée tardive ou un groupe qui voyage ensemble. Le devis dépend du trajet et du véhicule disponible. Si vous cherchez un taxi Lyon–Courchevel, comparez le point de dépose et la capacité réelle avant de choisir.",
    ],
    journey: [
      { title: "Identifier le bon village avant le départ", body: "Indiquez le nom complet et l’adresse du chalet, avec le secteur exact : Saint-Bon, Le Praz, Village, Moriond, 1850 ou La Tania. Un nom commercial peut exister dans plusieurs villages. Si votre réservation donne uniquement un nom, demandez à l’hébergeur un point d’accès routier et transmettez-le avec les coordonnées du voyage. Pour une résidence composée de plusieurs bâtiments, ajoutez le numéro ou l’entrée utilisée pour la remise des clés." },
      { title: "Organiser la prise en charge à Lyon", body: "Depuis Part-Dieu, précisez votre gare, le numéro du train et l’heure prévue. À Saint-Exupéry, communiquez le numéro de vol pour permettre le suivi et indiquez si le matériel doit être récupéré aux bagages hors format. En centre-ville, communiquez une entrée accessible au véhicule. Le point de rencontre se confirme avec Kdrive selon votre situation, notamment si les voyageurs arrivent séparément." },
      { title: "De Moûtiers à l’entrée du chalet", body: "L’axe principal passe par Albertville et Moûtiers, puis remonte vers les villages de Courchevel. Signalez une pause éventuelle ou une remise de clés ailleurs avant le départ, afin de vérifier si l’arrêt entre dans la course. La dépose se fait au pied de la résidence lorsque son accès est ouvert et praticable ; en cas de rue piétonne ou enneigée, convenez d’un point proche où vous pourrez sortir les bagages." },
    ],
    saturday: [
      "Le samedi, plusieurs villages des 3 Vallées partagent les mêmes axes au pied de la montagne. Pour le retour, raisonnez à partir de l’heure de votre train ou du début de l’enregistrement de votre vol. Tenez compte du temps de chargement, de la descente jusqu’à Moûtiers et d’un possible ralentissement en vallée avant de fixer votre prise en charge.",
      "Si votre horaire le permet, partez avant les grands mouvements de remise des clés. Convenez à l’avance d’un lieu où attendre avec les housses si votre départ de la résidence précède la course. En période de vacances scolaires, réservez aussi le retour avec l’aller, même si les deux points de départ sont différents.",
    ],
    faq: [
      { q: "Combien de temps faut-il pour rejoindre Courchevel depuis Lyon ?", a: "Prévoyez 2 h 15 à 3 h comme repère hors gros bouchons. Le temps de montée varie notamment entre Le Praz et 1850. Un samedi chargé ou une chute de neige peut allonger ce délai." },
      { q: "Quel prix prévoir pour un transfert Lyon–Courchevel ?", a: "Demandez un forfait avec le village, les deux adresses, la date et le véhicule souhaité. Kdrive vous communique le prix à valider avant confirmation. Faites préciser séparément un éventuel aller-retour ou un arrêt intermédiaire." },
      { q: "Puis-je venir avec mes skis, mes chaussures et mes valises ?", a: "Indiquez le nombre et la longueur des housses, puis le volume de vos autres affaires. Demandez une vérification de la capacité totale avant de choisir la berline ou le van, particulièrement si chacun apporte son matériel." },
      { q: "Comment demander un siège enfant ?", a: "Précisez l’âge, la taille et le poids des enfants dans la demande. Kdrive doit confirmer le dispositif adapté et sa disponibilité avant le départ. Pensez à inclure le siège dans la description de votre chargement." },
      { q: "Que faire si mon vol pour Lyon est retardé ?", a: "Communiquez votre numéro de vol au moment de réserver et prévenez Kdrive si votre vol change. Pour un retard important, faites reconfirmer l’heure effective et les conditions d’attente convenues." },
      { q: "Puis-je réserver le retour vers l’aéroport depuis un autre village ?", a: "Oui, indiquez séparément l’adresse de reprise et le vol de retour. Si vous rendez le chalet tôt, précisez aussi où vous rejoindrez le chauffeur avec vos bagages." },
    ],
    links: [
      {href:"/transfert-lyon-meribel",label:"Transfert Lyon → Méribel"},
      {href:"/transfert-lyon-val-thorens",label:"Transfert Lyon → Val Thorens"},
    ],
    sources: [
      {href:"https://courchevel.com/fr/venir-a-courchevel/",label:"Office de tourisme de Courchevel"},
      {href:"https://fr.mappy.com/itineraire/lyon/courchevel",label:"Itinéraire Lyon → Courchevel"},
    ],
  },
  "transfert-lyon-val-thorens": {
    station: "Val Thorens",
    place: "Val Thorens",
    valley: "Tarentaise · Vallée des Belleville",
    description: "Lyon → Val Thorens, env. 210 km et 2 h 30 à 3 h 15 en hiver. Réservez un VTC en berline ou van pour vos skis. Forfait à valider.",
    lead: "De Lyon à Val Thorens, comptez environ 210 km et une durée indicative de 2 h 30 à 3 h 15 en hiver lorsque la circulation reste fluide. Demandez votre forfait et réservez le transfert adapté à votre groupe et à son matériel.",
    distance: "Environ 210 km de Lyon centre à Val Thorens",
    winterDuration: "2 h 30 à 3 h 15 comme ordre de grandeur hors trafic exceptionnel",
    altitude: "Station à environ 2 300 m",
    forfait: "{{FORFAIT_VAL_THORENS}}", // TODO_CLIENT
    equipment: "Comptez séparément le matériel de ski, les chaussures et les sacs. Les bagages de chaque voyageur servent à dimensionner le coffre.",
    composition: "Pour un couple qui loue sur place, la berline peut suffire. Pour des snowboards ou plusieurs grandes valises, soumettez le chargement à Kdrive pour le van.",
    // TODO_PHOTO : photo réelle devant un hébergement de Val Thorens.
    modes: [
      "La navette limite le nombre de changements lorsqu’un départ de Lyon correspond à votre vol. À Val Thorens, identifiez l’emplacement de l’arrêt par rapport à la résidence et la possibilité de finir à pied avec les bagages. Ce mode convient si vous avez de la souplesse à l’arrivée ; il faut prévoir une solution si l’avion arrive après le dernier départ.",
      "Une combinaison train et car passe par Moûtiers–Salins–Brides-les-Bains. La ligne S63 dessert la vallée des Belleville jusqu’à Val Thorens selon les horaires publiés. Cette option se prépare en regardant le temps entre les deux départs et la place en soute. Une correspondance courte peut être inconfortable avec des housses et des poussettes.",
      "La voiture de location peut servir si vous comptez aussi vous déplacer dans la vallée pendant le séjour. Vérifiez le parking où elle restera et les conditions de déchargement indiquées par la résidence. Si vous vous déplacez uniquement à pied ou à ski une fois arrivé, comparez l’intérêt de garder une voiture stationnée à celui de réserver simplement un aller-retour.",
      "Un chauffeur privé est une option pour les voyageurs qui veulent monter directement dans les Belleville, en groupe ou sans porter les valises entre plusieurs transports. Le départ se réserve et la catégorie doit être choisie avec le volume de matériel en tête. Pour comparer avec un taxi Lyon–Val Thorens, demandez à chacun comment sont traités l’attente, les détours et la dépose.",
    ],
    journey: [
      {title:"Préparer la montée dans les Belleville",body:"Après Albertville et Moûtiers, la route rejoint la vallée des Belleville. La D117 passe par le secteur de Saint-Martin-de-Belleville et des Menuires avant la dernière montée. À 2 300 mètres, la météo à destination peut différer sensiblement de celle du départ à Lyon. Gardez à portée de main vêtements chauds et coordonnées de la résidence, notamment en cas d’arrivée après la fermeture de l’accueil."},
      {title:"Faire le lien entre le vol ou le train et le chauffeur",body:"Joignez les références du vol ou du train à la demande pour faciliter le suivi de l’arrivée. Pour des passagers sur plusieurs vols, dites qui attend qui et à quel moment le groupe est prêt. L’heure de rendez-vous doit permettre de récupérer les bagages spéciaux. Si vous souhaitez un arrêt en vallée avant de monter, signalez-le lors de la réservation pour confirmer sa faisabilité."},
      {title:"Vérifier le lieu de déchargement à la résidence",body:"Demandez au logement où un véhicule peut s’arrêter pour sortir les skis. Indiquez au chauffeur le bâtiment et le nom de l’entrée de dépose. Une adresse peut désigner une galerie piétonne ou un accès par l’arrière ; transmettez le point routier recommandé. En cas de neige ou de restriction, la dépose pourra être fixée au point praticable le plus proche."},
    ],
    saturday: [
      "Vous gagnez du temps le samedi si les bagages sont prêts, la remise des clés organisée et le point de reprise accessible. Pour un départ en fin de matinée, prévoyez du temps pour la circulation sur la D117 et le passage de Moûtiers. Pour un vol, votre marge dépend aussi de la dépose des skis à l’aéroport.",
      "Si vous pouvez choisir vos dates, demandez ce que coûte un départ un autre jour et comparez la disponibilité des véhicules. Lorsque le samedi est imposé, fixez votre retour dès que le vol est réservé. Vérifiez un ou deux jours avant le séjour l’état de la route et à nouveau le jour du départ en cas de neige.",
    ],
    faq: [
      {q:"Quelle durée prévoir pour le trajet Lyon–Val Thorens ?",a:"En conditions ordinaires, retenez une plage indicative de 2 h 30 à 3 h 15. La montée après Moûtiers compte dans ce temps. Avec une météo dégradée ou des départs de vacances, prévoyez davantage."},
      {q:"Le coût du VTC est-il confirmé avant de réserver ?",a:"Kdrive vous soumet le prix du trajet à partir des adresses, de la date, de la composition du groupe et de la catégorie disponible. Vérifiez que le forfait proposé couvre le détour éventuel pour les clés ou les différents points de reprise."},
      {q:"Un van convient-il avec des snowboards et plusieurs valises ?",a:"C’est la catégorie à demander lorsque le volume devient important. Indiquez les dimensions des housses et le nombre de passagers pour que Kdrive vérifie l’aménagement réellement disponible le jour du transfert."},
      {q:"Un enfant peut-il voyager avec son propre siège ?",a:"Signalez-le au moment du devis, avec les dimensions du siège et l’âge de l’enfant. Si vous préférez demander un équipement à Kdrive, faites confirmer le type de siège et sa mise à disposition."},
      {q:"Mon avion arrive plus tard que prévu : comment prévenir ?",a:"Gardez les coordonnées de Kdrive dans vos documents de voyage. Le numéro de vol aide à repérer un retard ; informez aussi le chauffeur si votre avion est détourné ou remplacé afin de convenir du nouveau rendez-vous."},
      {q:"À quelle heure prévoir le VTC retour vers Saint-Exupéry ?",a:"Partez de l’heure recommandée par la compagnie pour vous présenter au terminal. Remontez ensuite le trajet, le temps de chargement et une marge pour le trafic en vallée avant de définir l’heure de prise en charge."},
    ],
    links: [
      {href:"/transfert-lyon-les-menuires",label:"Transfert Lyon → Les Menuires"},
      {href:"/transfert-lyon-meribel",label:"Transfert Lyon → Méribel"},
    ],
    sources: [
      {href:"https://reservation.valthorens.com/acceder-a-val-thorens.html",label:"Accès officiel à Val Thorens"},
      {href:"https://fr.mappy.com/itineraire/lyon/val-thorens",label:"Itinéraire Lyon → Val Thorens"},
    ],
  },
  "transfert-lyon-tignes": {
    station: "Tignes",
    place: "Tignes",
    valley: "Haute Tarentaise",
    description: "Lyon → Tignes en chauffeur privé : env. 235 km et 3 h de route. Réservez une berline ou un van pour vos skis, avec forfait à valider.",
    lead: "Le transfert Lyon–Tignes représente environ 235 km et 3 h de route en conditions fluides, avec une marge à prévoir en hiver pour la montée. Demandez votre forfait et réservez avec le nom du village, le nombre de voyageurs et le volume de skis.",
    distance: "Environ 235 km de Lyon centre, selon le village",
    winterDuration: "Autour de 3 h à 3 h 30 en circulation ordinaire ; davantage les jours chargés",
    altitude: "Les Brévières vers 1 550 m, Le Lac autour de 2 100 m",
    forfait: "{{FORFAIT_TIGNES}}", // TODO_CLIENT
    equipment: "Déclarez les skis et snowboards avec leurs housses, surtout pour un séjour en groupe où les sacs de chacun s’ajoutent au matériel.",
    composition: "Une berline est à envisager avec un chargement léger ; demandez un van si les housses ou les valises occupent une partie importante du coffre.",
    // TODO_PHOTO : photo réelle devant un hébergement de Tignes, avec village identifié.
    modes: [
      "Avant d’opter pour une navette, vérifiez l’arrêt desservi aussi bien à Lyon qu’à Tignes. Certains voyageurs trouvent un horaire pratique à la sortie du terminal, mais la desserte du Val Claret ne répond pas au même besoin qu’un arrêt aux Brévières. Vérifiez le dernier départ disponible et les conditions du transport de skis pour votre service.",
      "Le train conduit vers Bourg-Saint-Maurice, d’où la ligne S83 peut vous rapprocher de votre village. C’est une solution adaptée quand vous arrivez assez tôt pour la correspondance et voyagez avec des bagages faciles à déplacer. Synchronisez l’heure d’arrivée du train et l’arrêt de la navette, puis vérifiez le dernier bout de trajet jusqu’au logement.",
      "En voiture de location, vous pilotez vos heures d’arrivée et pouvez vous arrêter en vallée. Vérifiez l’équipement hivernal fourni et le stationnement possible à Tignes. N’acceptez pas sans vérifier un itinéraire qui indique un passage par un col fermé en hiver. Si vous restez en station, demandez-vous si les trajets locaux justifient la location.",
      "Le transfert avec chauffeur privé évite le changement de transport à Bourg-Saint-Maurice et vous dépose au plus près de l’adresse routière convenue. Il peut être pertinent si vous voyagez à plusieurs, arrivez tard ou transportez de grandes housses. Réservez avec l’adresse du village et attendez la validation du prix et du véhicule avant de compter sur cette solution.",
    ],
    journey: [
      {title:"Identifier le village et son accès",body:"Tignes désigne plusieurs villages, de la vallée aux secteurs d’altitude. Donnez le nom de la résidence et le village : Les Brévières, Tignes 1800, Le Lavachet, Le Lac ou Val Claret. Si vous avez réservé au Lac, indiquez aussi le côté ou le bâtiment où l’accueil se trouve. Un point sur une carte transmis par l’hébergement aide à distinguer un accès routier d’une entrée piétonne ou d’une adresse générique."},
      {title:"Prévoir le suivi de votre arrivée à Lyon",body:"Lors d’une prise en charge à Lyon Part-Dieu, précisez ville de départ, numéro de train et heure affichée. Pour un transfert après un vol, indiquez le numéro de vol et le passage éventuel par le retrait spécial des skis. Le point et l’heure de rencontre se préparent avec Kdrive. Si des amis se joignent en route, regroupez les adresses de prise en charge pour que la faisabilité soit étudiée avant le devis."},
      {title:"Suivre la vallée jusqu’au Chevril",body:"L’itinéraire habituel remonte la Tarentaise par Albertville, Moûtiers et Bourg-Saint-Maurice puis continue vers la montée de Tignes. La bifurcation finale varie avec le village, sur le réseau du Chevril. Si vous voulez une pause avant la montée, signalez-la. L’arrêt de dépose est convenu avec l’hébergement quand l’entrée est piétonne, temporairement fermée ou difficile à atteindre à cause de la neige."},
    ],
    saturday: [
      "Au retour, une réservation prudentielle tient compte de deux temps : sortir du village et traverser la vallée après Bourg-Saint-Maurice. Une circulation lente peut commencer avant même Moûtiers. Si votre train ou avion impose une heure, présentez-la dès la demande de reprise et fixez une marge avec Kdrive au lieu d’appliquer la durée relevée un jour creux.",
      "Les voyageurs qui rendent du matériel le samedi matin gagnent à confirmer l’ouverture du magasin et les modalités de remise avant de prévoir leur sortie. Si possible, rassemblez le groupe près du point routier convenu avant le créneau de prise en charge et réservez suffisamment tôt pour demander un véhicule adapté au chargement du retour.",
    ],
    faq: [
      {q:"Lyon–Tignes prend-il vraiment trois heures ?",a:"Trois heures est un repère de circulation fluide. La destination exacte ajoute parfois quelques kilomètres et la météo peut ralentir la montée. Prévoyez souvent jusqu’à 3 h 30 hors gros encombrements, et plus selon l’état des routes."},
      {q:"Comment savoir combien coûte le trajet jusqu’au Val Claret ?",a:"Le devis doit partir des adresses exactes et de vos besoins, car Val Claret, les Brévières et Le Lac ne supposent pas toujours le même accès. Demandez le forfait et faites préciser les éventuelles étapes."},
      {q:"Les housses longues rentrent-elles si le groupe voyage en van ?",a:"Faites indiquer la longueur de la plus grande housse. Ajoutez le nombre de passagers, de sacs et de chaussures. La géométrie du coffre compte autant que son volume : vérifiez la configuration avec Kdrive."},
      {q:"Comment s’assurer d’avoir un siège adapté pour un enfant ?",a:"Notez la taille, le poids et l’âge de l’enfant. Si vous en transportez plusieurs, précisez aussi le nombre de sièges nécessaires pour que leur installation et la disponibilité soient vérifiées avant de confirmer."},
      {q:"Que devient le rendez-vous si mon avion est décalé ?",a:"Transmettez la référence du vol initial puis celle du vol de remplacement, s’il y en a un. Vérifiez la disponibilité du chauffeur sur le nouvel horaire et signalez un délai supplémentaire si du matériel manque au retrait."},
      {q:"Peut-on repartir d’un autre village vers l’aéroport de Lyon ?",a:"Indiquez le village et l’accès à l’endroit où vous passerez la dernière nuit. Un aller au Lac et un retour depuis les Brévières, par exemple, sont deux adresses différentes à préciser dans le devis."},
    ],
    links: [
      {href:"/transfert-lyon-val-disere",label:"Transfert Lyon → Val d’Isère"},
      {href:"/transfert-lyon-les-arcs",label:"Transfert Lyon → Les Arcs"},
    ],
    sources: [
      {href:"https://www.tignes.net/guide-station/mobilite/acces-station/venir-en-voiture",label:"Accès officiel à Tignes par la route"},
      {href:"https://www.tignes.net/guide-station/mobilite/acces-station/venir-en-train",label:"Gare de Bourg-Saint-Maurice et ligne S83"},
      {href:"https://www.tignes.net/preparer-son-sejour",label:"Villages de Tignes"},
      {href:"https://fr.mappy.com/itineraire/lyon/tignes",label:"Itinéraire Lyon → Tignes"},
    ],
  },
  "transfert-lyon-alpe-dhuez": {
    station: "Alpe d’Huez",
    place: "l’Alpe d’Huez",
    valley: "Oisans · Isère",
    description: "Lyon → Alpe d’Huez : 168 km et env. 2 h 15 à 2 h 45 en hiver. Réservez votre VTC en berline ou van pour les skis, forfait à valider.",
    lead: "Lyon et l’Alpe d’Huez sont à environ 168 km par la route, avec un repère hivernal de 2 h 15 à 2 h 45 hors gros bouchons. Demandez un forfait et réservez une dépose adaptée à votre résidence, à votre groupe et au matériel de ski.",
    distance: "Environ 168 km depuis Lyon centre",
    winterDuration: "Prévoyez 2 h 15 à 2 h 45 avec un trafic ordinaire",
    altitude: "Environ 1 860 m au centre de la station",
    forfait: "{{FORFAIT_ALPE_DHUEZ}}", // TODO_CLIENT
    equipment: "Ajoutez les casques et les sacs de chaussures dans l’estimation du volume, en plus des skis. Indiquez si certains voyageurs louent leur matériel sur place.",
    composition: "Une berline est envisageable pour un petit groupe peu chargé. Avec du matériel long ou beaucoup de sacs, demandez la catégorie van.",
    // TODO_PHOTO : photo réelle d’un véhicule Kdrive à l’Alpe d’Huez.
    modes: [
      "Les cars et navettes sont à comparer en fonction du point de départ à Lyon et de votre jour de voyage. Un service affiché depuis Grenoble ne part pas nécessairement de Lyon le même jour. Regardez la destination exacte et le règlement de bagages avant d’acheter le billet, puis préparez le dernier trajet entre l’arrêt et votre hébergement.",
      "Le train vers Grenoble, puis le car vers l’Oisans, constitue une alternative si les heures de correspondance fonctionnent. Regardez d’où part le car à Grenoble, à quelle heure il arrive en station et si un changement est prévu à Bourg-d’Oisans. La diversité des billets donne de la souplesse, mais demande de gérer les bagages à chaque correspondance.",
      "La location aide si vous prévoyez de circuler entre les villages autour de l’Alpe d’Huez. Intégrez le temps de retrait et de restitution, les équipements de montagne et le coût du stationnement dans votre comparaison. La montée en lacets depuis Bourg-d’Oisans demande aussi de garder du temps et de la marge si la route est blanche ou la visibilité réduite.",
      "Le chauffeur privé est adapté à une arrivée avec beaucoup de bagages, à un groupe qui souhaite garder le même véhicule jusqu’à sa porte ou à un train tardif. Le trajet et le prix sont préparés avec vos contraintes. Une dépose plus proche peut aussi éviter de traverser un quartier à pied avec les housses quand le car s’arrête plus loin.",
    ],
    journey: [
      {title:"Repérer la montée depuis l’Oisans",body:"Depuis Lyon, l’accès passe généralement par Grenoble, la vallée de la Romanche et Bourg-d’Oisans. La D211 monte ensuite vers Huez et la station. C’est le dernier tronçon qui peut changer le plus selon l’affluence et les conditions d’hiver. Si vous voyagez avec des personnes sensibles aux virages, gardez de l’eau à portée de main et parlez d’une pause éventuelle avant la montée."},
      {title:"Donner une adresse qui correspond à l’entrée routière",body:"Écrivez le nom de la résidence, le numéro du bâtiment et le quartier lorsqu’il est connu. Huez village et l’Alpe d’Huez ne sont pas le même point de dépose. Certains hébergements ont une réception séparée ou des entrées sur deux niveaux. Demandez à l’hôte où arrêter le véhicule pour décharger, surtout en cas de stationnement limité ou de restrictions temporaires."},
      {title:"Coordonner la prise en charge avec la gare ou l’aéroport",body:"Envoyez le numéro de train ou de vol avec la date pour que l’arrivée puisse être suivie. Un départ de Lyon centre doit aussi préciser la rue ou l’accès voiture de l’hôtel. Si vous comptez récupérer des clés ou un membre du groupe sur la route, faites confirmer l’arrêt dans votre demande. Prévoyez un contact joignable quand vient le moment de retrouver le véhicule."},
    ],
    saturday: [
      "La descente vers Bourg-d’Oisans et le retour par Grenoble peuvent être chargés au changement de locataires. Si vous voyagez le samedi, comparez un départ plus tôt avec l’heure de restitution des clés. Visant un vol, ajoutez le temps de remise du matériel en soute et l’accès au terminal avant de calculer le créneau de reprise.",
      "Bloquez le retour sans attendre les derniers jours, en particulier si plusieurs voyageurs et des skis imposent un van. Vérifiez auprès de la résidence s’il est possible de rassembler les valises en bas ou près d’une zone accessible. Une heure réaliste se décide en tenant compte de la circulation annoncée, de l’état de la route et de vos contraintes de départ.",
    ],
    faq: [
      {q:"Quelle est la distance entre Lyon et l’Alpe d’Huez ?",a:"Le trajet représente environ 168 km depuis Lyon centre. C’est un repère routier : le kilométrage depuis l’aéroport ou le compteur à l’arrivée au logement diffère selon les adresses et l’itinéraire."},
      {q:"Combien de temps prévoir et comment obtenir le forfait ?",a:"Comptez environ 2 h 15 à 2 h 45 dans des conditions ordinaires d’hiver. Pour le forfait, transmettez votre créneau, l’adresse de dépose et la catégorie souhaitée. Le prix est à valider avant confirmation."},
      {q:"Comment choisir entre berline et van avec des skis ?",a:"Dites combien de housses et de sacs vous emportez, en précisant leur taille. Des casques et des bottes peuvent prendre beaucoup de volume. Kdrive vérifie avec vous la place adaptée avant que vous confirmiez."},
      {q:"Peut-on demander un rehausseur à la réservation ?",a:"Oui, formulez la demande avec l’âge, la taille et le poids de l’enfant. Ne comptez sur l’équipement qu’une fois sa disponibilité confirmée pour la course concernée."},
      {q:"Qui prévenir si mon vol est retardé à l’aller ?",a:"Contactez Kdrive dès que vous connaissez le retard. Le numéro de vol facilite le suivi ; un vol remplacé ou un changement d’aéroport nécessite de s’accorder sur un nouveau lieu de prise en charge."},
      {q:"Le retour à Lyon Saint-Exupéry peut-il se réserver avec l’aller ?",a:"Précisez les deux dates, le lieu où vous souhaitez être repris et l’heure de départ du vol. Vérifiez que le devis distingue les deux trajets et prévoyez une marge de descente le samedi."},
    ],
    links: [
      {href:"/transfert-lyon-les-deux-alpes",label:"Transfert Lyon → Les Deux Alpes"},
      {href:"/transfert-stations-ski-depuis-lyon",label:"Voir les transferts vers les stations de l’Oisans"},
    ],
    sources: [
      {href:"https://www.alpedhuez.com/fr/decouvrir/station-fr/decouvrez-lalpe-dhuez/",label:"Distance et informations officielles de la station"},
      {href:"https://www.alpedhuez.com/wp-content/uploads/2020/12/alpedhuez-plan-promenade-web.pdf#page=2",label:"Plan officiel et altitude"},
    ],
  },
  "transfert-lyon-les-deux-alpes": {
    station: "Les Deux Alpes",
    place: "Les Deux Alpes",
    valley: "Oisans · Massif des Écrins",
    description: "Lyon → Les Deux Alpes en VTC : env. 175 km, 2 h 15 à 2 h 45 en hiver. Réservez une berline ou un van pour vos skis, forfait à valider.",
    lead: "Depuis Lyon centre, le trajet routier vers Les Deux Alpes est d’environ 175 km et prend généralement 2 h 15 à 2 h 45 en hiver hors gros bouchons. Demandez le forfait indiqué pour votre point de dépose et réservez une catégorie adaptée aux voyageurs et à leurs skis.",
    distance: "Autour de 175 km de Lyon centre, 160 km de l’aéroport selon la station",
    winterDuration: "Estimation de 2 h 15 à 2 h 45 hors trafic dense ou neige",
    altitude: "Station vers 1 650 m ; le secteur Village 1800 se situe plus haut",
    forfait: "{{FORFAIT_LES_DEUX_ALPES}}", // TODO_CLIENT
    equipment: "Précisez si vous voyagez avec du matériel de compétition, des housses doubles ou beaucoup de bagages volumineux.",
    composition: "Une berline convient si les sacs tiennent avec tous les voyageurs. À plusieurs avec matériel de glisse, demandez un van et faites confirmer la place.",
    // TODO_PHOTO : photo réelle d’une dépose Kdrive aux Deux Alpes.
    modes: [
      "Un car ou une navette depuis l’aéroport peut servir quand le jour et l’heure du service concordent avec votre arrivée. Vérifiez si le transport est direct et notez l’arrêt rattaché à votre quartier avant de réserver. Cette option vaut particulièrement lorsque vous logez près d’un arrêt et pouvez gérer vous-même les bagages jusqu’à votre porte.",
      "En train jusqu’à Grenoble puis en car, vous pouvez répartir votre trajet en deux étapes. La gare est à environ 70 km de la station selon l’office de tourisme : le second tronçon demande une vraie correspondance, pas uniquement une navette de quartier. Consultez le règlement des bagages et laissez du temps si vous traversez la gare avec les skis.",
      "La voiture louée est une option pour rejoindre des villages de l’Oisans pendant le séjour, avec la possibilité de partir à une heure choisie. Comparez les conditions du loueur pour le retour, le stationnement au logement et la disponibilité des équipements d’hiver. Vérifiez aussi l’accès indiqué par le logement : résidence en station et hébergement à Venosc impliquent des routes différentes.",
      "Vous cherchez un taxi aux Deux Alpes pour repartir vers Lyon ? Un chauffeur VTC sur réservation comme Kdrive est une autre possibilité. Le transfert privé peut vous éviter une correspondance et un trajet à pied de l’arrêt au logement. Précisez l’aller ou le retour et faites valider prix et volume lorsque votre groupe partage le véhicule.",
    ],
    journey: [
      {title:"Confirmer le secteur au-dessus de Mont-de-Lans",body:"L’accès à la station passe par Grenoble, la route de la Romanche et Bourg-d’Oisans, puis par la D213. Le nom de la commune peut couvrir la station, Mont-de-Lans ou un hébergement à Venosc. Donnez le numéro et le secteur, par exemple station 1650 ou Village 1800. Indiquez un point accessible en voiture si la réception se trouve sur un accès piéton."},
      {title:"Préparer le rendez-vous et les affaires à transporter",body:"Pour un départ de l’aéroport, fournissez le numéro de vol et informez le chauffeur si vous attendez une housse au carrousel hors format. Pour Part-Dieu, notez les références du train afin de faciliter le suivi et convenez du point de rencontre. Si vous voyagez en famille, signalez la poussette, les sièges ou les sacs supplémentaires dès la demande pour éviter de les découvrir au chargement."},
      {title:"Choisir la dernière étape jusqu’au logement",body:"La dépose devant l’entrée est recherchée lorsque la route et la circulation le permettent. Demandez à l’hôtel un emplacement de déchargement si sa rue est étroite ou fermée aux véhicules. Un passage au service de location ou une pause en vallée doivent être prévus au moment du devis ; un détour vers Venosc ne se traite pas comme un arrêt au milieu de l’avenue principale."},
    ],
    saturday: [
      "Prévoyez l’heure de reprise avant de finaliser votre retour. Le samedi cumule départs des résidences et arrivées en Oisans. Selon le sens du trafic, un ralentissement peut commencer sur la route de descente ou aux abords de Grenoble. Demandez une marge adaptée à l’heure de votre train, notamment si plusieurs voyageurs ont des correspondances différentes.",
      "Si votre logement impose une sortie tôt, vérifiez où attendre avec les skis et rassemblez le groupe avant l’arrivée du chauffeur. Quand les horaires sont flexibles, partir à un autre moment que celui choisi par la majorité des voyageurs peut réduire l’attente. Faites réserver le véhicule du retour dès que sa taille et le lieu de départ sont connus.",
    ],
    faq: [
      {q:"Combien de temps dure Lyon–Les Deux Alpes ?",a:"Le repère depuis Lyon centre est de 2 h 15 à 2 h 45 pour environ 175 km. Les accès au logement, le trafic près de Grenoble et la neige peuvent décaler l’arrivée. De l’aéroport, l’office de tourisme indique environ 160 km."},
      {q:"Comment connaître le prix du trajet de Lyon aux Deux Alpes ?",a:"Indiquez les adresses précises, la date et si vous partez de Lyon centre, de Part-Dieu ou de l’aéroport. Demandez le forfait correspondant au véhicule et au trajet avant de confirmer."},
      {q:"Peut-on monter aux Deux Alpes avec des housses de ski et des bagages hors format ?",a:"Oui si la capacité est confirmée avec Kdrive à partir de votre inventaire. Donnez la longueur des housses, comptez les chaussures et précisez si vous avez du matériel de compétition ou une poussette."},
      {q:"Quel équipement demander si un enfant participe au trajet ?",a:"Donnez les informations utiles pour trouver un siège adapté à chaque enfant. La présence d’un siège modifie l’occupation de la banquette ; confirmez la disponibilité de l’équipement en même temps que celle du véhicule."},
      {q:"Et si l’avion arrive en retard à Saint-Exupéry ?",a:"Signalez tout nouvel horaire ou changement de vol à Kdrive. Gardez votre téléphone joignable et prévoyez de redonner votre position dès que vous avez récupéré vos bagages."},
      {q:"Est-il possible de réserver le retour vers l’aéroport au départ de Venosc ?",a:"Indiquez Venosc et l’adresse routière précise dans la demande de retour. Le chauffeur doit connaître votre point de rencontre, en particulier si vous descendez de la station autrement que par la route."},
    ],
    links: [
      {href:"/transfert-lyon-alpe-dhuez",label:"Transfert Lyon → Alpe d’Huez"},
      {href:"/transfert-stations-ski-depuis-lyon",label:"Voir les stations desservies dans l’Oisans"},
    ],
    sources: [
      {href:"https://www.les2alpes.com/hiver/preparer-son-sejour/infos-pratiques/acceder-a-la-station/",label:"Accès officiel aux Deux Alpes"},
      {href:"https://www.les2alpes.com/hiver/skier-aux-2-alpes/domaine-skiable/secteurs-et-pistes/",label:"Altitude et secteurs des Deux Alpes"},
    ],
  },
};
