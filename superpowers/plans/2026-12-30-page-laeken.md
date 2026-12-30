# Page Laeken : plan d'implémentation

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**But :** publier `/zones/laeken`, reliée au reste du site, sans présenter Laeken comme une commune.

**Architecture :** `communes.ts` garde les 19 communes et gagne une liste `quartiers` ; `zones` réunit les deux pour les routes, le sitemap et la recherche par slug. Le gabarit `zones/[slug]` rend les deux, plus un bloc siège quand la zone porte `headquarters`.

**Stack :** Next.js 15 App Router, HeroUI v3, Tailwind 4, Playwright.

**Spec :** `superpowers/specs/2026-12-30-page-laeken-design.md`

## Global Constraints

- Branche `feat/page-laeken` depuis `dev`, PR vers `dev`.
- Texte visiteur : aucun tiret long (ni — ni –), ni prix, ni durée de chantier, ni fréquence d'intervention, ni tiers nommé.
- Le texte de Laeken est repris mot pour mot (validé par Ardonis).
- Adresse « Avenue Prudent Bols, 43 », identique à la fiche Google. Horaires : lundi à vendredi, 08:00-17:00.
- Aucune classe ne modifie le style d'un composant HeroUI ; pas de nouvelle dépendance.
- Exécution dans la session, puis une relecture indépendante de la branche avant la PR.

## Review Focus

1. « Les 19 communes » reste vrai : la liste des communes de `/zones` ne contient pas Laeken.
2. Le JSON-LD ne qualifie pas Laeken de ville (`City`) : `Place` contenu dans Bruxelles.
3. Pas de défilement horizontal à 320 px sur `/zones/laeken` (ajout à `PAGES`).
4. Les textes de Laeken et de Bruxelles-Ville ne se répètent pas (test de similarité étendu).
5. Le bloc siège n'apparaît sur aucune autre page de zone.

---

### Task 1 : la page Laeken

**Files :** Modify `src/lib/seo/communes.ts`, `src/app/zones/[slug]/page.tsx`, `src/app/zones/[slug]/intros.ts`, `src/app/sitemap.ts`, `public/llms.txt`, `e2e/helpers.mjs` ; Test `e2e/tests/zones.spec.mjs`

**Interfaces, produit :** `type Zone = { slug; name; postal; partOf?: string; headquarters?: true }`, `communes: Zone[]` (19), `quartiers: Zone[]` (Laeken, `partOf: "bruxelles-ville"`), `zones: Zone[]`, `getZone(slug): Zone | undefined`, `pickZones(slugs): Zone[]` (remplacent `getCommune` et `pickCommunes`).

- [x] Tests : `/zones/laeken` répond 200 avec son H1, sa description (1020), son canonique et son fil d'Ariane ; elle parle de rénovation complète d'appartement et de fuite de toiture ; bloc « Notre siège à Laeken » avec adresse, horaires et lien Maps, absent de `/zones/ixelles` et `/zones/bruxelles-ville` ; `areaServed` est un `Place` contenu dans Bruxelles-Ville ; sitemap et `llms.txt` ont 19 communes et Laeken ; longueur, similarité et formulations interdites couvrent Laeken.
- [x] Les voir échouer.
- [x] Implémenter. Les paragraphes d'un texte sont séparés par une ligne vide. Texte :

> Laeken (1020) a été une commune à part entière jusqu'en 1921, avant de rejoindre la Ville de Bruxelles. C'est ici que Macar a son siège. Entre l'église Notre-Dame, le domaine royal et le plateau du Heysel, on trouve des maisons mitoyennes de la fin du XIXe et du début du XXe siècle, des immeubles à appartements et de grands ensembles d'après-guerre comme la Cité Modèle.
>
> Dans un appartement, nous faisons la rénovation complète : électricité avec un nouveau tableau, salle de bain, cuisine, plafonds, peinture, carrelage et parquet. Le devis est détaillé poste par poste.
>
> Sur une maison, une fuite de toiture vient souvent d'un point précis : un solin, une noue, un chéneau en zinc, le pied du toit. Nous réparons ce qui peut l'être. Sinon, nous refaisons la couverture en tuiles ou en ardoises, la corniche, ou le toit plat en Derbigum ou en EPDM. Pour une urgence, nous intervenons en journée, du lundi au vendredi.
>
> En plomberie, nous posons des chaudières à condensation et remplaçons les vieilles canalisations en grès par du PVC. Les châssis en simple vitrage passent au PVC en double ou triple vitrage. Pour les syndics et les copropriétés, nous chiffrons aussi les parties communes : toit plat, corniches, descentes d'eau, canalisations. Visite et devis gratuits.

- [x] Les voir passer, puis commit `feat: add a Laeken page with the headquarters block`

### Task 2 : liens vers la page et fin du doublon

**Files :** Modify `src/app/zones/page.tsx`, `src/app/zones/[slug]/page.tsx`, `src/app/zones/[slug]/intros.ts` (`bruxelles-ville`), `src/app/_components/ServiceDetailBody.tsx`, `src/app/services/toiture/page.tsx`, `CLAUDE.md` ; Test `e2e/tests/zones.spec.mjs`, `e2e/tests/service-pages.spec.mjs`

- [x] Tests : `/zones` liste 19 communes et, à part, Laeken ; Bruxelles-Ville renvoie vers Laeken et ne décrit plus son bâti ; chaque page de service lie Bruxelles-Ville puis Laeken.
- [x] Les voir échouer, implémenter, les voir passer.
- [x] Commit `feat: link the Laeken page from zones, Bruxelles-Ville and services`

### Task 3 : contrôles et PR

- [x] `npx tsc --noEmit`, `npm run lint`, `npm run build`, suite e2e complète.
- [x] Navigateur : `/zones/laeken`, `/zones`, `/zones/bruxelles-ville` à 375 et 1440 px, console sans erreur, clics.
- [x] Relecture indépendante de la branche, corrections.
- [ ] PR vers `dev`, contrôles GitHub au vert.
