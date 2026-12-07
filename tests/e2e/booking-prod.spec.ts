import { expect, test, type Page } from "@playwright/test";

async function openBooking(page: Page) {
  await page.goto("/reserver");
  const reject = page.getByRole("button", { name: "Cookies : Tout refuser", exact: true });
  await reject.waitFor({ state: "visible", timeout: 5000 }).catch(() => undefined);
  if (await reject.isVisible()) await reject.click();
}

async function enterJourney(page: Page) {
  await openBooking(page);
  await page.getByRole("combobox", { name: "Départ", exact: true }).fill("Gare Lyon Part-Dieu, Lyon");
  await page.getByRole("combobox", { name: "Destination", exact: true }).fill("Aéroport Lyon-Saint-Exupéry, Colombier-Saugnieu");
  const tomorrow = new Date(Date.now() + 86_400_000).toISOString().slice(0, 10);
  await page.getByLabel("Date", { exact: true }).fill(tomorrow);
  await page.getByRole("combobox", { name: "Heure", exact: true }).click();
  await page.getByRole("button", { name: "12:00", exact: true }).click();
}

test("trajet réel en production, arrêt avant les coordonnées", async ({ page }) => {
  test.skip(process.env.BOOKING_MONITOR !== "1", "Monitor explicitly enabled in CI");
  await page.route("**/api/reservations", route => route.abort());
  try {
    await enterJourney(page);
    const placesResponse = page.waitForResponse(response => response.url().includes("places.googleapis.com") && response.url().includes("AutocompletePlaces"));
    await page.getByRole("button", { name: "Activer les suggestions Google" }).first().click();
    const places = await placesResponse;
    expect.soft(places.ok(), `Places HTTP ${places.status()}`).toBe(true);
    const response = page.waitForResponse(response => response.url().endsWith("/api/booking/options") && response.request().method() === "POST");
    await page.getByRole("button", { name: "Choisir ma catégorie", exact: true }).click();
    const routes = await response;
    expect.soft(routes.ok(), `Routes HTTP ${routes.status()}`).toBe(true);
    await expect(page.getByRole("heading", { name: "Choisissez votre catégorie" })).toBeVisible();
    await expect(page.getByText("Impossible de calculer ce trajet.", { exact: false })).toHaveCount(0);
    await expect(page.getByText("L’autocomplétion est indisponible.", { exact: false })).toHaveCount(0);
  } finally {
    await page.screenshot({ path: "test-results/booking-monitor.png" }).catch(() => undefined);
  }
});

test("panne simulée : le client peut envoyer la demande sans montant", async ({ page, baseURL }) => {
  test.skip(process.env.BOOKING_MONITOR === "1" || !baseURL?.includes("127.0.0.1"), "Mock only on local server");
  await page.route("**/api/booking/options", route => route.fulfill({ status: 503, json: { code: "ROUTE_PROVIDER_DENIED" } }));
  await page.route("**/api/monitoring/client-error", route => route.fulfill({ status: 204 }));
  await page.route("**/api/reservations", async route => {
    const data = route.request().postDataJSON();
    expect(data.pickup.address).toContain("Part-Dieu");
    expect(data.destination.source).toBe("manual");
    expect(data.vehicleSlug).toBe("essential");
    await route.fulfill({ status: 201, json: {
      reference: "KD-TEST", summary: { pickupAddress: data.pickup.address, destinationAddress: data.destination.address,
        pickupAt: data.pickupAt, passengers: 1, luggage: 0, vehicleSlug: data.vehicleSlug, priceStatus: "A_CONFIRMER" },
    } });
  });
  await enterJourney(page);
  await page.getByRole("button", { name: "Choisir ma catégorie", exact: true }).click();
  await expect(page.getByText("Nous vérifions votre trajet", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: /Essentiel/ }).click();
  await page.getByRole("button", { name: "Continuer", exact: true }).click();
  await page.getByRole("textbox", { name: "Téléphone", exact: true }).first().fill("0600000000");
  await page.getByRole("checkbox", { name: /conditions de réservation/ }).check();
  await page.getByRole("button", { name: "Recevoir mon prix" }).click();
  await expect(page).toHaveURL(/\/reservation\/confirmation\/KD-TEST$/);
  await expect(page.getByRole("heading", { name: /Demande reçue/ })).toBeVisible();
});

test("demande de rappel avec envoi simulé", async ({ page, baseURL }) => {
  test.skip(process.env.BOOKING_MONITOR === "1" || !baseURL?.includes("127.0.0.1"), "Mock only on local server");
  await page.route("**/api/booking/callback", route => route.fulfill({ status: 201, json: { ok: true } }));
  await openBooking(page);
  await page.getByText("Être rappelé", { exact: true }).click();
  await page.getByLabel("Nom", { exact: true }).fill("Test Kdrive");
  await page.getByLabel("Téléphone", { exact: true }).fill("0600000000");
  await page.getByLabel("Votre trajet", { exact: true }).fill("Lyon Part-Dieu vers Saint-Exupéry");
  await page.getByRole("button", { name: "Envoyer ma demande de rappel" }).press("Enter");
  await expect(page.getByText("Votre demande de rappel a été reçue.")).toBeVisible();
});
