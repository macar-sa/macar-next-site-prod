// Page for building managers and co-ownerships (spec 2026-12-30-page-syndics-design).
import { test, expect } from "@playwright/test";
import { prepare, open, jsonLd, events, fulfillFormspree, FORMSPREE_ENDPOINT } from "../helpers.mjs";

const PATH = "/syndics-et-coproprietes";
const URL = `https://www.macar.be${PATH}`;

test.use({ viewport: { width: 1440, height: 900 } });
test.beforeEach(async ({ context, baseURL }) => prepare(context, baseURL));

test("titre, description, canonique et fil d'Ariane", async ({ page }) => {
  const response = await page.goto(PATH);
  expect(response.status()).toBe(200);
  await expect(page.locator("h1")).toHaveText("Travaux pour syndics et copropriétés à Bruxelles");
  const description = await page.locator('meta[name="description"]').getAttribute("content");
  expect(description).toMatch(/syndics et les copropriétés/);
  expect(description.length).toBeLessThanOrEqual(160);
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", URL);
  const crumbs = (await jsonLd(page)).find((n) => n["@type"] === "BreadcrumbList");
  expect(crumbs.itemListElement.map((i) => i.item)).toEqual(["https://www.macar.be/", URL]);
});

test("données structurées : un service destiné aux syndics, rendu par Macar", async ({ page }) => {
  await open(page, PATH);
  const service = (await jsonLd(page)).find((n) => n["@type"] === "Service" && n.url === URL);
  expect(service["@id"]).toBe(`${URL}#service`);
  expect(service.areaServed.name).toBe("Région de Bruxelles-Capitale");
  expect(service.provider).toEqual({ "@id": "https://www.macar.be/#localbusiness" });
  expect(service.audience).toEqual({ "@type": "Audience", audienceType: "Syndics et copropriétés" });
});

test("travaux : ceux déjà faits pour des copropriétés, et rien d'autre", async ({ page }) => {
  await open(page, PATH);
  const works = page.locator("main section").filter({ has: page.getByRole("heading", { name: "Ce que nous faisons dans un immeuble" }) });
  await expect(works.getByRole("heading", { level: 3 })).toHaveText([
    "Toit plat", "Corniches et descentes d'eau", "Cheminées", "Façade", "Balcons et terrasses",
    "Canalisations", "Hall et cage d'escalier", "Appartements après une fuite",
  ]);
  // Not found in the quotes invoiced to co-ownerships: not announced.
  await expect(works).not.toContainText(/électri|éclairage|chauff|ascenseur|communs|peinture (de|des) (la )?cages? d'escalier/i);
});

test("conditions du devis : faits Macar, sans prix, délai de chantier ni règle de majorité", async ({ page }) => {
  await open(page, PATH);
  const text = await page.locator("main").innerText();
  // No extension of the quote is promised.
  await expect(page.getByText("Le devis est gratuit et valable 30 jours.", { exact: true })).toBeVisible();
  expect(text).toMatch(/5 % à la signature, 40 % au début des travaux, 45 % en cours de chantier et 10 % à la fin/);
  expect(text).toMatch(/échafaudage est toujours chiffré à part/);
  expect(text).toMatch(/en journée, du lundi au vendredi/);
  expect(text).toMatch(/à la charge de la copropriété/);
  expect(text).not.toMatch(/€|euros?\b|décennale|majorité|semaines?|[—–]/i);
});

test("bouton d'appel en haut, formulaire sur la page", async ({ page }) => {
  await open(page, PATH);
  const main = page.locator("main");
  await expect(main.getByRole("link", { name: "Appeler le 0478 23 50 08" }).first()).toBeInViewport();
  await main.getByRole("link", { name: "Demander un devis gratuit" }).click();
  await expect(page).toHaveURL(new RegExp(`${PATH}#contact$`));
  await expect(page.locator("#contact form")).toBeInViewport();
});

test("formulaire : la page des syndics est jointe à l'envoi", async ({ page, context }) => {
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

for (const from of ["/", "/services", "/about", "/services/toiture", "/services/renovation", "/services/plomberie", "/services/electricite"]) {
  test(`${from} : lien vers la page des syndics`, async ({ page }) => {
    await open(page, from);
    const link = page.locator(`main a[href="${PATH}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAccessibleName(/syndics et (des )?copropriétés/);
    await link.scrollIntoViewIfNeeded();
    await expect(link).toBeInViewport();
  });
}

test("sitemap et llms.txt", async ({ request }) => {
  expect(await (await request.get("/sitemap.xml")).text()).toContain(`<loc>${URL}</loc>`);
  expect(await (await request.get("/llms.txt")).text()).toContain(`(${URL})`);
});
