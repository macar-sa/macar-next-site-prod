# Page syndics et copropriétés

Demandée par Ardonis le 30/12/2026, à la suite de la page Laeken. Le texte est à relire dans la PR.

## Pourquoi

Au test de visibilité IA du 30/12/2026, Macar n'est jamais cité à « Entreprise de rénovation pour syndic d'immeuble à Bruxelles ». Les copropriétés sont pourtant de vrais clients. L'accueil ne parle ni de syndic ni de copropriété, et aucune page ne leur est destinée.

## But

Une page qui dit à un syndic ce que Macar fait dans un immeuble, comment se passe un devis à présenter en assemblée générale, et qui lui permet de demander une visite.

**Hors sujet :** page sinistres (la suivante), références de chantiers et photos (accord des clients nécessaire), règles légales de la copropriété (majorités, fonds de réserve).

**À éviter :** annoncer un travail que Macar n'a pas fait, nommer un client, un prix ou un délai.

## Approches

1. **Une page à part, `/syndics-et-coproprietes` (choisie).** Elle s'adresse à un public et traverse les métiers. Liée depuis l'accueil, les services et À propos.
2. Un cinquième service dans `services.ts` : réutilise le gabarit, mais « syndic » n'est pas un métier, et la grille, le catalogue JSON-LD et les redirections comptent quatre services.
3. Un article de blog : cible une question, pas une demande de devis.

## Contenu et vérification

Travaux vérifiés le 30/12/2026 dans les devis Dolibarr de copropriétés, au statut « facturé » : toit plat (Derbigum, isolation, coupole, avaloirs), corniches et descentes d'eau, cheminées, joints de façade, balcons (armature, ciment, peinture), étanchéité et carrelage de terrasses, décharge sur trois niveaux, chambres de visite, carrelage de hall, vitres de cage d'escalier, remise en état d'appartements après une fuite. L'EPDM, l'isolation sous crépi et le remplacement du grès par du PVC viennent de `src/lib/services.ts`.

Absents des devis facturés à des copropriétés, donc **pas annoncés** : peinture de cage d'escalier, éclairage et électricité des communs, chaufferie collective.

Conditions du devis : celles de la page À propos (30 jours, 5 / 40 / 45 / 10 %, échafaudage à part, responsabilité civile entreprise) et de `services.ts` (démarches de voirie à la charge du client). Les options dans un même devis ont été vues dans plusieurs devis de copropriétés.

## Étapes

- [x] Tests e2e : page, contenu, conditions, formulaire, données structurées, liens, sitemap, `llms.txt`, 320 px.
- [x] Bloc de demande de devis extrait de `ServiceDetailBody` dans `QuoteSection`, partagé par les deux.
- [x] Page, liens (accueil, `/services`, quatre pages de service, À propos), sitemap, `llms.txt`, `CLAUDE.md`.
- [x] Contrôles, captures à 375 et 1440 px, relecture indépendante, PR vers `dev`.
