// Page for leaks and water damage (spec 2026-12-30-page-fuites-design).
import { test, expect } from "@playwright/test";
import { prepare, open, jsonLd, events, fulfillFormspree, FORMSPREE_ENDPOINT } from "../helpers.mjs";

const PATH = "/fuites-et-degats-des-eaux";
const URL = `https://www.macar.be${PATH}`;

test.use({ viewport: { width: 1440, height: 900 } });
test.beforeEach(async ({ context, baseURL }) => prepare(context, baseURL));

const section = (page, name) => page.locator("main section").filter({ has: page.getByRole("heading", { level: 2, name }) });

test("titre, description, canonique et fil d'Ariane", async ({ page }) => {
  const response = await page.goto(PATH);
  expect(response.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("Réparation de fuites et dégâts des eaux à Bruxelles");
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  expect(description).toMatch(/fuite de toiture ou de plomberie/i);
  expect(description.length).toBeLessThanOrEqual(160);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", URL);
  const crumbs = (await jsonLd(page)).find((n) => n["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i) => i.item)).toEqual(["https://www.macar.be/", URL]);
});

test("données structurées : un service rendu par Macar", async ({ page }) => {
  await open(page, PATH);
  const service = (await jsonLd(page)).find((n) => n["@type"] === "Service" && n.url === URL);
  expect(service["@id"]).toBe(`${URL}#service`);
  expect(service.areaServed.name).toBe("Région de Bruxelles-Capitale");
  expect(service.provider).toEqual({ "@id": "https://www.macar.be/#localbusiness" });
});

test("que faire tout de suite : trois étapes, avec le numéro à appeler", async ({ page }) => {
  await open(page, PATH);
  const steps = section(page, "Que faire tout de suite ?");
  await expect(steps.getByRole("listitem")).toHaveCount(3);
  await expect(steps.getByRole("heading", { level: 3 })).toHaveText([
    "Limitez les dégâts", "Prenez des photos et prévenez votre assureur", "Appelez-nous",
  ]);
  await expect(steps.locator('a[href="tel:+32478235008"]')).toHaveCount(1);
  // Same advice as the article: photos before anything is moved, the insurer before the repairs.
  await expect(steps).toContainText("Photographiez les dégâts avant de déplacer les meubles");
  await expect(steps).toContainText("il faut son accord avant les réparations définitives");
});

test("mobile : les conseils avant la deuxième photo", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await open(page, PATH);
  const steps = section(page, "Que faire tout de suite ?");
  const list = await steps.getByRole("list").boundingBox();
  const photo = await steps.locator("img").boundingBox();
  expect(photo.y).toBeGreaterThan(list.y + list.height);
});

test("la cause, puis les dégâts", async ({ page }) => {
  await open(page, PATH);
  await expect(section(page, "Nous réparons la cause").getByRole("heading", { level: 3 })).toHaveText([
    "Toit en pente", "Toit plat", "Corniches et descentes d'eau", "Cheminée",
    "Terrasses et balcons", "Tuyaux dans les murs", "Salle de bain et cuisine", "Canalisations",
  ]);
  await expect(section(page, "Puis nous remettons les pièces en état").getByRole("heading", { level: 3 })).toHaveText([
    "Plafonds", "Murs", "Sols",
  ]);
});

test("questions : réponses visibles sans clic", async ({ page }) => {
  await open(page, PATH);
  const questions = section(page, "Vos questions");
  await expect(questions.getByRole("heading", { level: 3 })).toHaveText([
    "Mon toit fuit, qui appeler ?",
    "Comment savoir d'où vient la fuite ?",
    "Faut-il attendre l'expert avant de réparer ?",
    "J'ai déjà un rapport. Que faire ?",
    "L'eau vient de l'appartement du dessus ou de chez le voisin. Que faire ?",
    "Venez-vous la nuit ou le week-end ?",
  ]);
  for (const answer of await questions.locator("h3 + p").all()) await expect(answer).toBeVisible();
  await expect(questions.locator("h3 + p")).toHaveCount(6);
});

// Not confirmed by Macar (no invoiced tarping, leak detection is not a Macar service), or kept
// for the quote (payment terms, contract clauses).
test("ni promesse non confirmée, ni prix, ni délai, ni tiers nommé", async ({ page }) => {
  await open(page, PATH);
  const text = await page.locator("main").innerText();
  expect(text).toMatch(/en journée, du lundi au vendredi/);
  expect(text).not.toMatch(/bâch|détection|facturation directe|tiers payant|franchise|24\s*h|7j|rapidement|immédiat/i);
  expect(text).not.toMatch(/€|euros?\b|%|paiement|acompte|30 jours|à la charge|décennale|semaines?|[—–]/i);
  expect(text).not.toMatch(/ND ?Detect|Polygon|Ethias|AXA|\bAG\b/i);
});

test("bouton d'appel en haut, formulaire sur la page", async ({ page }) => {
  await open(page, PATH);
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Appeler le 0478 23 50 08" }).first()).toBeInViewport();
  await main.getByRole("link", { name: "Demander un devis gratuit" }).click();
  await expect(page).toHaveURL(new RegExp(`${PATH}#contact$`));
  await expect(page.locator("#contact form")).toBeInViewport();
});

test("formulaire : la page est jointe à l'envoi", async ({ page, context }) => {
  test.skip(!FORMSPREE_ENDPOINT, "build sans NEXT_PUBLIC_FORMSPREE_ENDPOINT");
  const bodies = await fulfillFormspree(context);
  await open(page, PATH);
  const form = page.locator("#contact form");
  await form.getByLabel("Nom et Prénom", { exact: true }).fill("Jeanne Test");
  await form.getByLabel("Email", { exact: true }).fill("jeanne@example.com");
  await form.getByLabel("Téléphone", { exact: true }).fill("0470000000");
  await form.getByLabel("Message", { exact: true }).fill("Bonjour");
  await form.getByRole("button", { name: "Envoyer" }).click();
  await expect(page.getByText("Merci pour votre confiance")).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(bodies[0].page).toBe(PATH);
  expect(await events(page)).toEqual([["generate_lead", { lead_source: "formulaire_contact" }]]);
});

test("photos chargées, note Google", async ({ page }) => {
  await open(page, PATH);
  const photos = page.locator("main img");
  await expect(photos).toHaveCount(2);
  for (const photo of await photos.all()) {
    await photo.scrollIntoViewIfNeeded();
    await expect(photo).toHaveAttribute("alt", /.{20,}/);
    await expect.poll(() => photo.evaluate((img) => img.naturalWidth)).toBeGreaterThan(0);
  }
  await expect(page.locator("main").getByRole("link", { name: "Note 5,0 sur 5, 20 avis Google" })).toBeVisible();
});

for (const from of [
  "/", "/services", "/services/toiture", "/services/plomberie", "/services/renovation", "/services/electricite",
  "/syndics-et-coproprietes", "/zones/laeken", "/zones/uccle", "/blog/degats-eaux-toiture-sinistre-assurance",
]) {
  test(`${from} : lien vers la page des fuites`, async ({ page }) => {
    await open(page, from);
    // Out of the FAQ of the home page, whose closed answers hide their own links.
    const link = page.locator(`main a[href="${PATH}"]:not(#faq *)`);
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAccessibleName(/fuites et dégâts des eaux/i);
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
  });
}

test("sitemap et llms.txt", async ({ request }) => {
  expect(await (await request.get("/sitemap.xml")).text()).toContain(`<loc>${URL}</loc>`);
  expect(await (await request.get("/llms.txt")).text()).toContain(`(${URL})`);
});
