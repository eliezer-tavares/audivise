// Marco 3: interface do estúdio no navegador (a mesma servida
// pela shell Tauri), auditoria axe-core e anúncios aria-live.
import { test, expect } from "@playwright/test";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const CAMINHO_AXE = require.resolve("axe-core/axe.min.js");

test.describe("audivise estúdio marco 3: interface", () => {
  test("abre anunciando, grava, pausa, retoma e para anunciando", async ({ page }) => {
    await page.goto("/ui/index.html");
    await expect(page.locator("#anuncios")).toHaveText("Interface do estúdio pronta");
    await page.getByRole("button", { name: "Iniciar gravação" }).click();
    await expect(page.locator("#anuncios")).toHaveText("Gravação iniciada");
    await expect(page.locator("#estado")).toHaveText("gravando");
    await page.keyboard.press("Control+Shift+P");
    await expect(page.locator("#anuncios")).toHaveText("Gravação pausada");
    await page.keyboard.press("Control+Shift+P");
    await expect(page.locator("#anuncios")).toHaveText("Gravação retomada");
    await page.keyboard.press("Control+Shift+E");
    await expect(page.locator("#anuncios")).toHaveText("Estado atual: gravando");
    await page.getByRole("button", { name: "Parar gravação" }).click();
    await expect(page.locator("#anuncios")).toHaveText("Gravação parada");
  });

  test("ação inválida anuncia erro em assertive", async ({ page }) => {
    await page.goto("/ui/index.html");
    await page.getByRole("button", { name: "Pausar gravação" }).click();
    await expect(page.locator("#alertas")).toContainText("Ação não permitida");
  });

  test("troca de idioma anuncia no novo idioma", async ({ page }) => {
    await page.goto("/ui/index.html");
    await page.selectOption("#idioma", "en");
    await expect(page.locator("#anuncios")).toHaveText("Language changed: English");
    await expect(page.getByRole("button", { name: "Start recording" })).toBeVisible();
  });

  test("axe-core sem violações graves", async ({ page }) => {
    await page.goto("/ui/index.html");
    await page.addScriptTag({ path: CAMINHO_AXE });
    const graves = await page.evaluate(async () => {
      const resultado = await globalThis.axe.run(document, {
        resultTypes: ["violations"],
      });
      return resultado.violations
        .filter((v) => ["serious", "critical"].includes(v.impact))
        .map((v) => `${v.id}: ${v.help}`);
    });
    expect(graves).toEqual([]);
  });
});
