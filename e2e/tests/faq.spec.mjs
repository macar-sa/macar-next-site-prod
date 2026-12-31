// Spec 7: FAQ, one open answer per column, arrows, Home and End. Native v3 Accordion (spec 4).
import { test, expect } from "@playwright/test";
import { prepare, open, keyboardFocus, jsonLd } from "../helpers.mjs";

test.use({ viewport: { width: 1440, height: 900 } });
test.beforeEach(async ({ context, baseURL }) => prepare(context, baseURL));

const triggers = (page) => page.locator("#faq [data-faq-trigger]");
const expanded = (page) => triggers(page).evaluateAll((els) => els.map((e) => e.getAttribute("aria-expanded")));
const activeIndex = (page) => page.evaluate(() => [...document.querySelectorAll("#faq [data-faq-trigger]")].indexOf(document.activeElement));

// Client problems first, then questions about Macar (spec 2026-12-30-page-fuites-design).
const QUESTIONS = [
  "Mon toit fuit, que faire ?",
  "Que faire après un dégât des eaux ?",
  "Mon installation électrique n'est pas conforme au RGIE. Pouvez-vous la remettre en ordre ?",
  "Travaillez-vous pour les syndics et les copropriétés ?",
  "Comment contacter Macar pour un devis ?",
  "Qu'est-ce que Macar ?",
  "Quels services propose Macar ?",
  "Où est située l'entreprise Macar ?",
  "Macar intervient-elle uniquement à Bruxelles ?",
  "Depuis quand Macar existe-t-elle ?",
];

test("10 questions en 2 colonnes de 5, titres h2, toutes fermées", async ({ page }) => {
  await open(page, "/");
  const perColumn = await page.locator("#faq [data-faq-column]").evaluateAll((cols) => cols.map((c) => c.querySelectorAll("[data-faq-trigger]").length));
  expect(perColumn).toEqual([5, 5]);
  await expect(page.locator("#faq h2 [data-faq-trigger]")).toHaveText(QUESTIONS);
  expect(await expanded(page)).toEqual(Array(10).fill("false"));
});

test("données structurées : les mêmes questions que sur la page", async ({ page }) => {
  await open(page, "/");
  const faq = (await jsonLd(page)).find((n) => n["@type"] === "FAQPage");
  expect(faq.mainEntity.map((q) => q.name)).toEqual(QUESTIONS);
  for (const q of faq.mainEntity) {
    expect(q.acceptedAnswer.text, q.name).toMatch(/.{60,}/);
    expect(q.acceptedAnswer.text, q.name).not.toMatch(/bâch|nuit|week-end|24\s*h|€|%|[—–]/);
  }
  // A leak or water damage: the insurer is told before the repairs.
  for (const q of faq.mainEntity.slice(0, 2)) expect(q.acceptedAnswer.text, q.name).toMatch(/photo.*assureur/s);
});

test("une seule réponse ouverte par colonne, colonnes indépendantes", async ({ page }) => {
  await open(page, "/");
  const state = (...open) => Array.from({ length: 10 }, (_, i) => String(open.includes(i)));
  await triggers(page).nth(0).click();
  await triggers(page).nth(1).click();
  await triggers(page).nth(7).click();
  await expect.poll(() => expanded(page)).toEqual(state(1, 7));
  await expect(page.getByText("Macar est située au 43, avenue Prudent Bols")).toBeVisible();
  await triggers(page).nth(1).click();
  await expect.poll(() => expanded(page)).toEqual(state(7));
});

test("liens des réponses : cachés tant que la réponse est fermée, puis ouvrent la page", async ({ page }) => {
  await open(page, "/");
  for (const [index, href] of [[0, "/fuites-et-degats-des-eaux"], [1, "/fuites-et-degats-des-eaux"], [2, "/services/electricite"], [3, "/syndics-et-coproprietes"]]) {
    const item = page.locator("#faq [data-slot='accordion-item']").nth(index);
    const link = item.locator(`a[href="${href}"]`);
    await expect(link).toHaveCount(1);
    await expect(link).toBeHidden();
    await triggers(page).nth(index).click();
    await expect(link).toBeVisible();
  }
  await page.locator("#faq a[href='/syndics-et-coproprietes']").click();
  await expect(page).toHaveURL(/\/syndics-et-coproprietes$/);
});

test("flèches, Début et Fin déplacent le focus dans la colonne, sans boucler ni ouvrir", async ({ page }) => {
  await open(page, "/");
  await keyboardFocus(page, triggers(page).nth(0));
  for (const [key, index] of [["ArrowDown", 1], ["ArrowDown", 2], ["ArrowDown", 3], ["ArrowDown", 4], ["ArrowDown", 4], ["Home", 0], ["ArrowUp", 0], ["End", 4], ["ArrowUp", 3]]) {
    await page.keyboard.press(key);
    expect(await activeIndex(page), `après ${key}`).toBe(index);
  }
  await keyboardFocus(page, triggers(page).nth(5));
  for (const [key, index] of [["ArrowUp", 5], ["End", 9], ["ArrowDown", 9], ["Home", 5]]) {
    await page.keyboard.press(key);
    expect(await activeIndex(page), `après ${key}`).toBe(index);
  }
  expect(await expanded(page)).toEqual(Array(10).fill("false"));
});

test("style natif : séparateurs et indicateur de l'Accordion v3, ni <hr> ni flèche v2", async ({ page }) => {
  await open(page, "/");
  await expect(page.locator("#faq hr")).toHaveCount(0);
  await expect(page.locator('#faq path[d="M15.5 19l-7-7 7-7"]')).toHaveCount(0);
  await expect(page.locator('#faq [data-slot="accordion-indicator"]')).toHaveCount(10);
});

// Audit 2026-11-23: the service area is described the same way everywhere (Macar, 23/11/2026).
test("zone d'intervention : Belgique, avant tout Bruxelles", async ({ page }) => {
  await open(page, "/");
  await expect(page.locator("#faq")).toContainText(
    "Macar intervient partout en Belgique, et avant tout à Bruxelles, où l'entreprise est basée depuis 2002.",
  );
});
