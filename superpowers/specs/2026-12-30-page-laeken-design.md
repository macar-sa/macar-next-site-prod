# Page Laeken (1020)

Validé par Ardonis le 30/12/2026 (texte et intégration).

## Pourquoi

Test de visibilité IA du 30/12/2026 : 10 questions de clients, sans nommer Macar, posées à Google (mode IA), ChatGPT et Gemini. Macar est cité 2 fois sur 30, les deux fois pour une rénovation d'appartement à Laeken, où se trouve son siège. Le site n'a pourtant aucune page Laeken : le quartier n'est cité que dans le texte de Bruxelles-Ville. À « Couvreur à Laeken 1020 pour une fuite de toiture », Macar n'est jamais cité.

## But

Une page qui répond aux deux questions sur Laeken du test (rénovation complète d'appartement, fuite de toiture) et qui dit que le siège y est. Aucun résultat garanti dans les réponses des IA : le même test sera refait plus tard.

**Hors sujet :** pages syndics et sinistres (ensuite, une par une), fiche Google, nombre d'avis affiché, texte des pages de service.

**À éviter :** présenter Laeken comme une commune ; une page qui répète celle de Bruxelles-Ville.

## Approches

1. **`/zones/laeken` sur le gabarit des communes (choisie).** Même mise en page, mêmes données structurées, un seul endroit à entretenir. Demande de distinguer les quartiers des communes dans les données.
2. Une page à part (`/laeken`) : plus libre, mais duplique le gabarit.
3. Enrichir la page Bruxelles-Ville : rien à créer, mais ni titre, ni adresse, ni H1 « Laeken ».

## Contenu

Texte validé, en quatre paragraphes : voir la tâche 1 du plan `superpowers/plans/2026-12-30-page-laeken.md`.

Faits vérifiés : commune jusqu'en 1921, église Notre-Dame, domaine royal, Heysel (visit.brussels, « L'architecture à Laeken ») ; Cité Modèle, ensemble d'après-guerre (be.brussels, « Cités-jardins, cités ouvrières et cités modèles »). « Maisons mitoyennes de la fin du XIXe et du début du XXe siècle » reprend la page Bruxelles-Ville, sans source externe trouvée. Les travaux viennent de `src/lib/services.ts`.

## Intégration

- Laeken est un quartier de Bruxelles-Ville, à part des 19 communes : « les 19 communes » reste vrai partout.
- Bloc « Notre siège à Laeken » : adresse (43, comme la fiche Google), horaires, lien Google Maps.
- Liens vers la page depuis `/zones` (rubrique à part), Bruxelles-Ville et les quatre pages de service (en deuxième, après Bruxelles-Ville).
- Bruxelles-Ville : passages sur Laeken raccourcis pour éviter le doublon.
- Sitemap, `llms.txt`, `CLAUDE.md` et tests e2e suivent.

## Laissé au développeur

Noms dans le code, place exacte du bloc siège, forme du lien dans la page Bruxelles-Ville.
