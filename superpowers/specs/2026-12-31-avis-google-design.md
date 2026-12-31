# Avis Google : mise à jour, boutons et citations sur les pages

Date : 31/12/2026. Demande : mettre les avis Google à jour et mieux les montrer sur le site.

## Constat

- Le site annonce 20 avis, la fiche Google en compte 21 (note 5,0, lue le 31/12/2026). Seul avis publié depuis le 23/11/2026 : Thomas Dorchain.
- « Plus d'avis », sous le carrousel de l'accueil, est un texte sans lien. Rien ne permet de laisser un avis.
- Les pages de service, syndics et fuites n'ont aucun avis.

## Approches

1. **Avis tenus à la main dans `src/data/reviews.ts` (choisie).** Une vingtaine d'avis, peu de nouveaux par mois.
2. API Places de Google : cinq avis au maximum, clé et facturation à gérer.
3. Widget d'un tiers : script externe, cookies, consentement à revoir.

## Ce qui change

- Avis de Thomas Dorchain ajouté, compteur à 21.
- Sous le carrousel : « Voir tous les avis sur Google » (fiche Maps, onglet Avis) et « Laisser un avis » (formulaire Google). Le lien `search.google.com/local/reviews` est écarté : il ouvre une page de résultats avec des annonces de concurrents.
- Bloc `ClientQuotes` « Ce que disent nos clients » avant le formulaire des pages de service, syndics et fuites : trois avis, choisis quand c'est possible parce qu'ils parlent de ces travaux.

## Règles

- Une citation est reprise mot pour mot : le build échoue si elle n'est pas dans le texte de l'avis. Une coupe est signalée par « […] », une traduction par « (traduit de l'italien) ».
- Rien ne laisse croire qu'un client est syndic ou qu'il a eu une fuite s'il ne le dit pas.
- Pas de photo de profil dans ce bloc : aucune requête de plus vers Google.
- Pas de nouveau JSON-LD : les avis restent déclarés sur l'accueil.

## Étapes

- [x] Tests e2e
- [x] Données, boutons, bloc `ClientQuotes`
- [x] Contrôles, captures à 375 et 1440 px, relecture indépendante, PR vers `dev`
