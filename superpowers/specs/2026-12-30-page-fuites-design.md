# Page fuites et dégâts des eaux, FAQ de l'accueil

Demandée par Ardonis le 30/12/2026, après l'évaluation de la visibilité IA du site. Le texte est à relire dans la PR.

## Pourquoi

Au test du 30/12/2026, Macar n'est jamais cité à « Couvreur à Laeken 1020 pour une fuite de toiture » ni à « Entreprise pour réparer un dégât des eaux après sinistre à Bruxelles ». La page Toiture ne contient le mot « fuite » qu'une fois, et aucune page ne répond à quelqu'un qui a de l'eau chez lui. La FAQ de l'accueil parle de Macar, pas des problèmes du client.

## But

Une page qui dit à quelqu'un qui a une fuite quoi faire tout de suite, ce que Macar répare (la cause, puis les dégâts), et comment la joindre.

**Hors sujet :** le dossier d'assurance en détail (l'article du blog s'en charge), les autres pages précises (corniche, RGIE, chaudière, façade), les photos de chantiers.

**À éviter :** un prix, un délai, une intervention de nuit ou le week-end, un assureur ou une société de détection nommés, un travail que Macar ne fait pas.

## Approches

1. **Une page à part, `/fuites-et-degats-des-eaux` (choisie).** Le client ne sait pas si sa fuite relève du couvreur ou du plombier : la page réunit les deux et la remise en état.
2. Une section de plus sur les pages Toiture et Plomberie : coupe la réponse en deux et reste noyée dans de longues listes.
3. Compléter l'article du blog : il explique le dossier d'assurance, il ne sert pas à demander une visite.

## Contenu et vérification

Travaux vérifiés le 30/12/2026 dans les devis Dolibarr au statut « facturé » : tuiles, faîtières et arêtiers, pied du toit, tour de velux, étanchéité de toit plat réparée (Derbigum, EPDM), solins, corniches en zinc, conduite et décharge réparées dans un mur, mitigeur encastré, siphon, canalisations en grès et chambres de visite, travaux sur la base d'un rapport de détection, murs (plafonnage enlevé et refait, enduisage, peinture), plafonds, parquet et carrelage remis en état. Cheminée, avaloirs, joints de douche, terrasses et recherche de fuite viennent de `src/lib/services.ts`.

Absent des devis facturés, donc **pas annoncé** : le bâchage d'urgence. L'article du blog le mentionne : à confirmer par Macar.

Conseils au client : couper l'eau ou le courant, photographier avant de déplacer les meubles, prévenir l'assureur, attendre en principe son accord avant les travaux définitifs. Ils reprennent l'article du blog, sans règle chiffrée.

FAQ de l'accueil : dix questions au lieu de sept, les problèmes du client d'abord. « Proposez-vous des travaux de toiture et de plomberie ? » disparaît, « Quels services propose Macar ? » y répond déjà. Une réponse peut porter un lien vers la page qui la détaille.

## Étapes

- [x] Tests e2e : page, contenu, formulaire, données structurées, liens, sitemap, `llms.txt`, 320 px, FAQ de l'accueil.
- [x] Page, liens (accueil, `/services`, pages de service, zones, syndics, article du blog), sitemap, `llms.txt`, `CLAUDE.md`.
- [x] Contrôles, captures à 375 et 1440 px, relecture indépendante, PR vers `dev`.
