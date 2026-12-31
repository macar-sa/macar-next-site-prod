// Commune pages and their /zones hub (plan 2026-11-23-corrections-audit-seo-geo).
import { test, expect } from "@playwright/test";
import { prepare, open, jsonLd } from "../helpers.mjs";

const SLUGS = [
  "bruxelles-ville", "uccle", "schaerbeek", "ixelles", "etterbeek", "saint-gilles", "forest",
  "woluwe-saint-lambert", "woluwe-saint-pierre", "anderlecht", "jette", "evere",
  "molenbeek-saint-jean", "ganshoren", "koekelberg", "berchem-sainte-agathe",
  "auderghem", "watermael-boitsfort", "saint-josse-ten-noode",
];
// Laeken has its own page but is a district of Bruxelles-Ville, not a 20th commune.
const ALL_SLUGS = [...SLUGS, "laeken"];
const introText = async (page) => (await page.locator("main [data-zone-text]").allInnerTexts()).join("\n");

test.beforeEach(async ({ context, baseURL }) => prepare(context, baseURL));

test("/zones : une page qui liste chaque commune", async ({ page }) => {
  const response = await page.goto("/zones");
  expect(response.status()).toBe(200);
  await expect(page.locator("h1")).toHaveCount(1);
  for (const slug of SLUGS) await expect(page.locator(`main a[href="/zones/${slug}"]`)).toHaveCount(1);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.macar.be/zones");
});

test("fil d'Ariane d'une commune : Accueil, Zones, commune", async ({ page }) => {
  await open(page, "/zones/ixelles");
  const crumbs = (await jsonLd(page)).find((n) => n["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i) => i.item)).toEqual([
    "https://www.macar.be/",
    "https://www.macar.be/zones",
    "https://www.macar.be/zones/ixelles",
  ]);
});

test("pied de page : lien vers les zones desservies", async ({ page }) => {
  await open(page, "/");
  await expect(page.locator("footer").getByRole("link", { name: "Zones desservies" })).toHaveAttribute("href", "/zones");
});

test("sitemap : /zones présent", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).toContain("<loc>https://www.macar.be/zones</loc>");
});

// All 19 Brussels communes have a page since task 11: the hub says so, without "déjà".
test("/zones : les 19 communes bruxelloises", async ({ page }) => {
  await open(page, "/zones");
  await expect(page.locator("main")).not.toContainText("qui ont déjà leur page");
  await expect(page.locator("main")).toContainText("les 19 communes de la Région de Bruxelles-Capitale");
});

// Task 11: every commune has its own introduction, long enough and not a copy of another one.
const words = (text) => text.trim().split(/\s+/).filter(Boolean);
const vocabulary = (text, name) => {
  const nameWords = new Set((name.toLowerCase().match(/\p{L}+/gu) ?? []));
  return new Set((text.toLowerCase().match(/\p{L}{4,}/gu) ?? []).filter((w) => !nameWords.has(w)));
};

test("chaque commune a son texte, et les textes diffèrent", async ({ page }) => {
  test.setTimeout(120_000);
  const intros = [];
  for (const slug of ALL_SLUGS) {
    const response = await page.goto(`/zones/${slug}`);
    expect(response.status(), slug).toBe(200);
    const name = await page.locator("main h1").innerText();
    const text = await introText(page);
    expect(words(text).length, `${slug} : nombre de mots`).toBeGreaterThanOrEqual(120);
    intros.push({ slug, vocab: vocabulary(text, name.replace(/^.* à /, "")) });
  }
  for (let i = 0; i < intros.length; i++) {
    for (let j = i + 1; j < intros.length; j++) {
      const a = intros[i].vocab, b = intros[j].vocab;
      const common = [...a].filter((w) => b.has(w)).length;
      const jaccard = common / (a.size + b.size - common);
      expect(jaccard, `${intros[i].slug} / ${intros[j].slug}`).toBeLessThan(0.5);
    }
  }
});

test("19 communes et Laeken dans le sitemap et llms.txt", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  const inSitemap = new Set(xml.match(/https:\/\/www\.macar\.be\/zones\/[a-z-]+/g));
  expect(inSitemap.size).toBe(20);
  for (const slug of ALL_SLUGS) expect(xml).toContain(`<loc>https://www.macar.be/zones/${slug}</loc>`);
  const llms = await (await request.get("/llms.txt")).text();
  const inLlms = new Set(llms.match(/\/zones\/[a-z-]+/g));
  expect(inLlms.size).toBe(20);
  for (const slug of ALL_SLUGS) expect(llms).toContain(`/zones/${slug})`);
});

// Phase 2 review: wording that claimed unchecked facts, work Macar does not list, or legal effects
// stated as certain.
test("textes des communes : ni affirmation non vérifiée ni effet légal présenté comme certain", async ({ page }) => {
  test.setTimeout(120_000);
  const forbidden = [
    /on nous appelle/i,
    /est née de l'industrie/i,
    /\b(noues|solins)( et (les )?\p{L}+)? en plomb/iu,
    /cloisons|plâtrerie/i,
    /devis[^.]*sur place/i,
    /l'installation électrique est à revoir/i,
    /impose aussi/i,
    /ancienne église villageoise, la vieille église/i,
  ];
  for (const slug of ALL_SLUGS) {
    await page.goto(`/zones/${slug}`);
    const text = await introText(page);
    for (const rule of forbidden) expect(text, `${slug} : ${rule}`).not.toMatch(rule);
  }
});

// Owner decision (2026-12-30): what Macar does for the client, no local history, sights or figures
// about the commune. Short text next to the photo, the rest below it.
test("textes des communes : ce que Macar fait, sans histoire ni monuments", async ({ page }) => {
  test.setTimeout(120_000);
  const tourism = /siècle|église|collégiale|basilique|abbaye|château|prieuré|musée|\bparcs?\b|étangs?|domaine|campus|Art (nouveau|déco)|peuplée|étendue|surnommée|années 19|forêt|plus (petite|grande|dense|verte)s? (commune|de la Région)|\((10|11|12)\d\d\)/i;
  for (const slug of ALL_SLUGS) {
    await page.goto(`/zones/${slug}`);
    const paragraphs = await page.locator("main [data-zone-text]").allInnerTexts();
    expect(paragraphs.length, slug).toBe(4);
    expect(paragraphs[0], slug).toMatch(/Macar/);
    expect(paragraphs[0], slug).toMatch(/gratuit/);
    expect(words(paragraphs[0]).length, slug).toBeLessThanOrEqual(45);
    expect(paragraphs.join(" "), slug).not.toMatch(tourism);
    expect(paragraphs.join(" "), slug).not.toMatch(/[—–]/);
  }
});

// Laeken (plan 2026-12-30-page-laeken): the district of the headquarters.
test("Laeken : titre, description, canonique et fil d'Ariane", async ({ page }) => {
  const response = await page.goto("/zones/laeken");
  expect(response.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("Rénovation, plomberie, électricité et toiture à Laeken");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Laeken \(1020\)/);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://www.macar.be/zones/laeken");
  const crumbs = (await jsonLd(page)).find((n) => n["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i) => i.name)).toEqual(["Accueil", "Zones", "Laeken"]);
});

test("Laeken : rénovation d'appartement, fuite de toiture et urgences en journée", async ({ page }) => {
  await open(page, "/zones/laeken");
  const text = await introText(page);
  expect(text).toMatch(/dans un appartement, nous faisons la rénovation complète/i);
  expect(text).toMatch(/fuite de toiture/i);
  expect(text).toMatch(/en journée, du lundi au vendredi/i);
  expect(text).toMatch(/syndics et les copropriétés/i);
  expect(text).toMatch(/^Macar est installée à Laeken\./);
  expect(text).not.toMatch(/[—–]/);
});

test("bloc siège : sur Laeken seulement", async ({ page }) => {
  await open(page, "/zones/laeken");
  const main = page.locator("main");
  await expect(main.getByRole("heading", { name: "Notre siège à Laeken" })).toBeVisible();
  await expect(main).toContainText("Avenue Prudent Bols, 43");
  await expect(main).toContainText("08:00-17:00");
  const map = main.getByRole("link", { name: "Voir sur Google Maps" });
  await expect(map).toHaveAttribute("href", /^https:\/\/www\.google\.com\/maps\/place\/Macar/);
  await expect(map).toHaveAttribute("rel", /noopener/);
  for (const slug of ["ixelles", "bruxelles-ville"]) {
    await open(page, `/zones/${slug}`);
    await expect(main.getByRole("heading", { name: /Notre siège/ }), slug).toHaveCount(0);
  }
});

test("données structurées : Laeken est un lieu de Bruxelles-Ville, pas une ville", async ({ page }) => {
  const zoneService = async () => (await jsonLd(page)).find((n) => n["@type"] === "Service" && n.url?.includes("/zones/"));
  await open(page, "/zones/laeken");
  expect((await zoneService()).areaServed).toEqual({
    "@type": "Place",
    name: "Laeken",
    containedInPlace: { "@type": "City", name: "Bruxelles-Ville" },
  });
  await open(page, "/zones/ixelles");
  expect((await zoneService()).areaServed).toEqual({ "@type": "City", name: "Ixelles" });
});

test("/zones : Laeken à part des 19 communes", async ({ page }) => {
  await open(page, "/zones");
  const lists = page.locator("main section").nth(1);
  const headings = await lists.locator("h2").allInnerTexts();
  expect(headings).toEqual(["Communes de la Région de Bruxelles-Capitale", "Le quartier de notre siège, à Bruxelles-Ville"]);
  // The group of links right under each heading.
  const under = (heading) =>
    lists.getByRole("heading", { name: heading }).locator("xpath=following-sibling::div[1]")
      .locator("a").evaluateAll((links) => links.map((a) => a.getAttribute("href")));
  expect(await under(headings[0])).toEqual(SLUGS.map((slug) => `/zones/${slug}`));
  expect(await under(headings[1])).toEqual(["/zones/laeken"]);
});

test("photo et note Google en haut d'une page de commune", async ({ page }) => {
  await open(page, "/zones/uccle");
  const hero = page.locator("main section").first();
  await expect(hero.getByRole("link", { name: "Note 5,0 sur 5, 21 avis Google" })).toBeVisible();
  const photo = hero.locator("img");
  await expect(photo).toHaveAttribute("alt", /.{20,}/);
  await expect.poll(() => photo.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
});

test("Bruxelles-Ville renvoie vers Laeken sans répéter son texte", async ({ page }) => {
  await open(page, "/zones/bruxelles-ville");
  await expect(page.locator("main section").first().getByRole("link", { name: "Laeken (1020)" })).toHaveAttribute("href", "/zones/laeken");
  await expect(page.locator("main")).not.toContainText("plateau du Heysel");
});
