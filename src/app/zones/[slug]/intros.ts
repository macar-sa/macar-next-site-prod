// Introduction of each zone page. Rules (owner decision, 2026-12-30): what Macar does for the client,
// taken from src/lib/services.ts, in plain words. No local history, sights or figures about the
// commune, no price, no duration, no street, no client, no claim on how often Macar works there.
// First paragraph: shown next to the photo, 45 words at most. The three others are shown below it.
// A zone of communes.ts without a text here fails the build (see page.tsx).
const text = (...paragraphs: [string, string, string, string]) => paragraphs.join("\n\n");

export const intros: Record<string, string> = {
  "bruxelles-ville": text(
    "Macar intervient dans toute la commune de Bruxelles-Ville, du centre à Neder-Over-Heembeek et Haren. Notre siège est à Laeken. Toiture, plomberie, électricité, rénovation intérieure : la visite et le devis sont gratuits.",
    "Dans le centre, l'accès est souvent étroit et l'échafaudage se pose sur le trottoir. Le chantier s'organise avec les voisins et, s'il y en a un, le commerce du rez-de-chaussée.",
    "Sur le toit, nous refaisons la couverture en tuiles ou en ardoises, les corniches, les chéneaux en zinc et les toits plats des annexes, en Derbigum ou en EPDM.",
    "À l'intérieur, nous remplaçons les vieilles canalisations en grès par du PVC jusqu'à la chambre de visite, nous refaisons l'installation électrique avec un nouveau tableau, et nous rénovons les salles de bain. Nous posons aussi des chaudières à condensation et des châssis PVC en double vitrage.",
  ),
  laeken: text(
    "Macar est installée à Laeken. Nous rénovons des appartements et des maisons : toiture, plomberie, électricité, salle de bain, peinture, carrelage. Nous venons voir les travaux sur place, et la visite et le devis sont gratuits.",
    "Dans un appartement, nous faisons la rénovation complète : électricité avec un nouveau tableau, salle de bain, cuisine, plafonds, peinture, carrelage et parquet. Le devis est détaillé poste par poste.",
    "Sur une maison, une fuite de toiture vient souvent d'un point précis : un solin, une noue, un chéneau en zinc, le pied du toit. Nous réparons ce qui peut l'être. Sinon, nous refaisons la couverture en tuiles ou en ardoises, la corniche, ou le toit plat en Derbigum ou en EPDM. Pour une urgence, nous intervenons en journée, du lundi au vendredi.",
    "En plomberie, nous posons des chaudières à condensation et remplaçons les vieilles canalisations en grès par du PVC. Les châssis en simple vitrage passent au PVC en double ou triple vitrage. Pour les syndics et les copropriétés, nous chiffrons aussi les parties communes : toit plat, corniches, descentes d'eau, canalisations.",
  ),
  uccle: text(
    "Villa, maison ou appartement à Uccle : Macar s'occupe du toit, de la plomberie, de l'électricité et des finitions intérieures. Nous venons voir les travaux, puis vous recevez un devis gratuit.",
    "Le toit d'une grande villa a souvent plusieurs versants, des lucarnes, des noues et des arêtiers. Nous refaisons la couverture en tuiles ou en ardoises, la sous-toiture, l'isolation et toute la zinguerie. Sur un immeuble, nous refaisons le toit plat et l'étanchéité des terrasses.",
    "À l'intérieur, nous refaisons les peintures, les plafonds en gyproc, le carrelage et le parquet. Les vieux châssis laissent la place à du PVC en double ou triple vitrage.",
    "Pour le chauffage, nous posons une chaudière à condensation et nous tubons la cheminée. En électricité, nous installons un nouveau tableau, le câblage, les spots et l'éclairage. Nous rénovons aussi la salle de bain au complet.",
  ),
  schaerbeek: text(
    "Vous avez une maison à Schaerbeek, ou un appartement dans une maison divisée ? Macar répare et rénove, de la cave au toit. La visite et le devis sont gratuits.",
    "Toiture en pente à rue, plate-forme à l'arrière : nous reprenons les tuiles ou les ardoises, les noues et les solins en zinc, les noquets en plomb, les corniches en bois, les chéneaux, et l'étanchéité en Derbigum ou en EPDM.",
    "Dans une petite copropriété, la toiture, la façade et les canalisations se décident à plusieurs. Notre devis détaille chaque poste, pour que chacun sache ce qui est prévu. Dans la cave, nous remplaçons les tuyaux en grès et les chambres de visite par du PVC.",
    "Dans le logement, nous refaisons l'électricité avec un nouveau tableau et des saignées, la peinture, les plafonds, le carrelage et le parquet. En façade : isolation et crépi à l'arrière, peinture et réparation des corniches à rue.",
  ),
  ixelles: text(
    "Macar rénove des appartements et des maisons à Ixelles, et travaille aussi pour les copropriétés et leurs syndics. Nous passons voir les travaux et le devis est gratuit.",
    "Dans un immeuble, le matériel monte par la cage d'escalier : il faut protéger les parties communes et s'accorder avec le syndic avant de commencer. Sur les toits plats, nous remplaçons l'étanchéité, les coupoles et les verrières.",
    "Dans votre appartement, nous refaisons la peinture, les plafonds en gyproc, la salle de bain et le parquet flottant. Avant une vente, si le contrôle électrique relève des infractions, nous refaisons le tableau et le câblage.",
    "Sur une maison, nous réparons la toiture en ardoises ou en tuiles, la corniche en bois et le chéneau en zinc, et nous isolons la façade arrière sous crépi. En plomberie : chaudière à condensation, boiler, sanitaires et canalisations.",
  ),
  etterbeek: text(
    "À Etterbeek, Macar rénove des maisons mitoyennes et des appartements : toit, électricité, plomberie, châssis, finitions. La visite et le devis sont gratuits.",
    "Beaucoup de maisons ont un toit en pente côté rue et une plate-forme côté jardin. Nous refaisons les deux : couverture, sous-toiture, isolation, étanchéité en Derbigum ou en EPDM, corniches et descentes d'eau en zinc.",
    "Dans une maison divisée en appartements, nous séparons les circuits électriques par logement, nous posons des boilers ou une chaudière à condensation, et nous refaisons les salles de bain et les évacuations jusqu'à l'égout.",
    "Contre le bruit de la rue, nous remplaçons le simple vitrage par des châssis PVC en double ou triple vitrage. À l'intérieur, nous reprenons les prises et l'éclairage, puis nous faisons les plafonds, la peinture, le carrelage et le parquet.",
  ),
  "saint-gilles": text(
    "Macar rénove des maisons anciennes et des appartements à Saint-Gilles, de la toiture à la salle de bain. Nous venons voir les travaux et le devis est gratuit.",
    "À l'intérieur, nous repeignons avec soin les hauts plafonds et les boiseries, nous refaisons la salle de bain, et nous posons un parquet flottant quand l'ancien plancher ne peut pas être gardé.",
    "En toiture, nous refaisons les versants en ardoises ou en tuiles, la corniche en bois, le chéneau en zinc et la plate-forme arrière, en Derbigum ou en EPDM. Si votre bien est classé ou situé dans une zone protégée, des démarches d'urbanisme sont en principe nécessaires : nous travaillons sur la base des autorisations obtenues.",
    "Quand la maison est divisée en plusieurs logements, nous installons un tableau électrique par appartement et nous refaisons les évacuations et les sanitaires.",
  ),
  forest: text(
    "Un toit à refaire, une salle de bain à rénover, une chaudière à remplacer : Macar s'occupe de votre maison ou de votre appartement à Forest. La visite et le devis sont gratuits.",
    "Nous refaisons les toitures en tuiles avec sous-toiture et isolation, les corniches et les descentes en zinc. Nous cimentons les cheminées et remplaçons les solins. Sur l'annexe ou le garage, nous posons une étanchéité en Derbigum ou en EPDM.",
    "En plomberie, les vieux tuyaux en grès vers l'égout sont remplacés par du PVC. Nous posons des chaudières à condensation, avec tubage de la cheminée.",
    "À l'intérieur, nous rafraîchissons les peintures et les plafonds, nous posons du parquet flottant et nous modernisons l'électricité : tableau, prises, éclairage. Pour gagner en confort, nous remplaçons les anciens châssis par du PVC en double vitrage.",
  ),
  "woluwe-saint-lambert": text(
    "Appartement, maison ou immeuble en copropriété à Woluwe-Saint-Lambert : Macar chiffre et réalise vos travaux de toiture, de plomberie, d'électricité et de rénovation. La visite et le devis sont gratuits.",
    "Quand le toit plat d'un immeuble fatigue, nous posons une isolation et une nouvelle étanchéité par-dessus l'ancienne couche, qui sert alors de pare-vapeur, avec de nouveaux relevés, avaloirs et coupoles. Le devis, poste par poste, aide l'assemblée générale à décider.",
    "Dans un appartement, nous remplaçons les châssis d'origine par du PVC, nous refaisons la salle de bain et nous reprenons l'électricité : tableau, circuits, prises.",
    "Pour une maison, nous refaisons le toit en tuiles et les corniches en zinc, nous isolons la façade arrière sous crépi et nous installons chaudière à condensation, boiler et canalisations.",
  ),
  "woluwe-saint-pierre": text(
    "Macar rénove des villas, des maisons et des appartements à Woluwe-Saint-Pierre. Expliquez-nous votre projet : nous passons voir et nous vous envoyons un devis gratuit.",
    "Un toit avec plusieurs versants, des lucarnes et des souches de cheminée demande du soin à chaque jonction. Nous refaisons la couverture en tuiles ou en ardoises, les noues, les arêtiers, la zinguerie et les velux, ainsi que le toit plat du garage ou de l'annexe.",
    "Pour le confort, nous isolons la façade arrière sous crépi et nous remplaçons les anciens châssis. Nous posons aussi chaudière à condensation, radiateurs et sanitaires.",
    "À l'intérieur : peinture, plafonds en gyproc, enduisage, carrelage de salle de bain. Avant la vente d'une maison, le contrôle de l'installation électrique est en principe obligatoire : nous pouvons remettre le tableau et le câblage en ordre.",
  ),
  anderlecht: text(
    "Macar intervient partout à Anderlecht, pour une fuite, un toit à refaire ou une rénovation complète. Vous nous montrez les travaux, nous vous remettons un devis gratuit.",
    "Dans une maison ancienne, nous commençons par l'essentiel : la toiture, les canalisations en grès à remplacer par du PVC jusqu'à la chambre de visite, et l'installation électrique à reprendre avec un nouveau tableau.",
    "Dans une maison plus récente, les travaux portent plutôt sur le toit plat en Derbigum ou en EPDM, les corniches et les descentes en zinc, les châssis PVC et l'isolation de la façade sous crépi.",
    "Ensuite viennent les pièces à vivre : peinture, plafonds, carrelage, parquet et salle de bain. Pour le chauffage, nous installons une chaudière à condensation et nous tubons la cheminée.",
  ),
  jette: text(
    "Un toit qui arrive en fin de vie, un plafond taché par une infiltration, une salle de bain à refaire : Macar s'en occupe à Jette. La visite et le devis sont gratuits.",
    "Quand les tuiles vieillissent, la zinguerie suit souvent. Nous refaisons en une fois la couverture, la sous-toiture, l'isolation, les corniches, les chéneaux et les descentes, puis la plate-forme arrière en Derbigum ou en EPDM.",
    "Après un dégât des eaux, nous partons du rapport de l'expert, s'il y en a un : nous réparons, puis nous remettons en état les plafonds et les peintures.",
    "Nous posons aussi carrelage, parquet flottant et plafonds en gyproc, nous isolons les façades sous crépi, et nous remplaçons chaudière, boiler, sanitaires et évacuations. En électricité : tableau, prises, interrupteurs et spots.",
  ),
  evere: text(
    "Maison ou immeuble à Evere : Macar refait les toitures, isole les façades et rénove l'intérieur. La visite et le devis sont gratuits.",
    "Quand les tuiles, les corniches, les descentes d'eau ou les solins de cheminée arrivent en fin de vie, nous les remplaçons. Nous refaisons aussi les toits plats des garages en Derbigum ou en EPDM.",
    "Pour isoler, nous travaillons par l'extérieur sous crépi quand la façade le permet, sinon par l'intérieur. Les châssis d'origine passent au PVC en double ou triple vitrage.",
    "Nous modernisons l'électricité avec un nouveau tableau, et la plomberie avec une chaudière à condensation, des sanitaires et des canalisations en PVC. Pour une copropriété, nous chiffrons le toit plat, les terrasses et les canalisations communes poste par poste.",
  ),
  "molenbeek-saint-jean": text(
    "Macar rénove des maisons et des immeubles à Molenbeek-Saint-Jean, du toit jusqu'aux canalisations de la cave. Le devis est gratuit, après une visite.",
    "Dans une rue étroite, un chantier se prépare : échafaudage sur le trottoir, stationnement à réserver, évacuation des déchets. Nous en parlons avec vous dès la visite.",
    "Nous refaisons les toitures en tuiles, les plates-formes en Derbigum ou en EPDM, les corniches et les chéneaux en zinc. Au sous-sol, les tuyaux en grès et les chambres de visite sont remplacés par du PVC.",
    "Dans les étages, nous refaisons le câblage électrique et le tableau, les plafonds en gyproc, la peinture, le carrelage et le parquet. Remplacer un simple vitrage par un châssis PVC en double vitrage améliore aussi le confort d'une maison mitoyenne.",
  ),
  ganshoren: text(
    "Vous habitez un appartement ou une maison à Ganshoren, ou vous gérez un immeuble ? Macar s'occupe de la toiture, de la plomberie, de l'électricité et de la rénovation. La visite et le devis sont gratuits.",
    "Pour les parties communes, nous refaisons le toit plat avec son isolation, les coupoles, les terrasses, les descentes d'eau et les canalisations. Chaque poste a sa ligne dans le devis, ce qui facilite la décision en assemblée générale.",
    "Dans un appartement, nous rénovons la salle de bain, nous remplaçons les châssis par du PVC en double ou triple vitrage et nous installons un nouveau tableau électrique.",
    "Pour une maison : toiture en tuiles avec sous-toiture, gouttières en zinc, velux, isolation de la façade arrière sous crépi. Côté chauffage : chaudière à condensation, radiateurs et tubage de cheminée.",
  ),
  koekelberg: text(
    "Macar rénove des maisons mitoyennes et de petits immeubles à Koekelberg, un étage ou la maison entière. Nous venons voir les lieux et le devis est gratuit.",
    "Quand deux toits se touchent, la jonction doit être bien faite : nous posons des noquets en plomb et des solins en zinc, et nous raccordons proprement la couverture à celle du voisin. Nous refaisons aussi les plates-formes, les chéneaux et les descentes.",
    "À chaque étage, nous pouvons refaire les plafonds en gyproc, la peinture, le carrelage, le parquet flottant et la salle de bain.",
    "Côté technique, nous remplaçons les vieilles évacuations par du PVC, nous posons une chaudière à condensation ou un boiler, et nous refaisons le tableau et le câblage. Les fenêtres en simple vitrage sont remplacées par des châssis PVC.",
  ),
  "berchem-sainte-agathe": text(
    "À Berchem-Sainte-Agathe, Macar refait votre toit, isole votre façade et rénove votre intérieur. La visite et le devis sont gratuits.",
    "Pour une réfection complète de toiture, nous déposons les anciennes tuiles, nous posons la sous-toiture, l'isolation, le contre-lattage et la couverture neuve, puis les gouttières et les descentes en zinc. Les toits plats de l'annexe et du garage sont refaits en Derbigum ou en EPDM.",
    "L'isolation par l'extérieur sous crépi et des châssis PVC en double ou triple vitrage améliorent le confort de la maison.",
    "À l'intérieur, nous faisons peinture, plafonds, carrelage et parquet. Pour une nouvelle salle de bain, nous nous chargeons aussi des sanitaires, des prises, de l'éclairage et du câblage. Nous pouvons aussi remplacer la chaudière ou les chambres de visite.",
  ),
  auderghem: text(
    "Macar répare et rénove des maisons, des villas et des immeubles à Auderghem. Nous venons voir les travaux et le devis est gratuit.",
    "Les feuilles et l'humidité fatiguent les gouttières et les descentes d'eau. Une zinguerie en bon état évite bien des infiltrations : nous remplaçons les corniches, les chéneaux et les avaloirs.",
    "Nous refaisons les toitures en tuiles ou en ardoises avec sous-toiture et isolation, les lucarnes et les velux. Sur les immeubles, nous refaisons les toits plats en Derbigum ou en EPDM, avec des relevés neufs.",
    "Pour l'intérieur : peinture, plafonds en gyproc, carrelage, parquet flottant, salle de bain. Nous isolons les façades sous crépi, nous remplaçons les châssis et les chaudières, et nous reprenons le tableau, les circuits et l'éclairage.",
  ),
  "watermael-boitsfort": text(
    "Maison de cité-jardin, villa ou appartement à Watermael-Boitsfort : Macar rénove le toit, l'intérieur et les installations. La visite et le devis sont gratuits.",
    "Dans une cité-jardin protégée, l'aspect extérieur doit souvent être conservé : une toiture ou des châssis ne se changent pas librement. Nous travaillons sur la base des règles et des autorisations qui s'appliquent à votre bien.",
    "En toiture, nous refaisons la couverture en tuiles, la sous-toiture, l'isolation, les rives, les lucarnes et les descentes en zinc, ainsi que les plates-formes en Derbigum ou en EPDM.",
    "Dans la maison, nous refaisons la peinture, les plafonds en gyproc, le carrelage et la salle de bain. Nous posons une chaudière à condensation avec tubage de la cheminée, et nous reprenons le tableau et le câblage électriques.",
  ),
  "saint-josse-ten-noode": text(
    "Macar rénove des immeubles et des maisons divisées en appartements à Saint-Josse-ten-Noode, un logement à la fois ou tout le bâtiment. La visite et le devis sont gratuits.",
    "L'accès se fait souvent par une cage d'escalier étroite : nous protégeons les parties communes et nous évacuons les déchets par la rue. Au besoin, l'échafaudage se pose sur le trottoir.",
    "Pour chaque logement : salle de bain, plafonds en gyproc, peinture, parquet flottant et tableau électrique séparé. Les châssis en simple vitrage passent au PVC en double ou triple vitrage.",
    "Pour l'ensemble de l'immeuble, nous refaisons la toiture en ardoises ou en tuiles, la corniche en bois et la plate-forme arrière avec son isolation, et nous remplaçons les canalisations communes en grès et les chaudières.",
  ),
};
