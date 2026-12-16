import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
test("comparison filters and source tracing work", async ({ page }) => {
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.locator(".study-card")).toHaveCount(3);
  await page.getByLabel("Korsu & Huusko 2009", { exact: false }).uncheck();
  await expect(page.locator(".study-card")).toHaveCount(2);
  await page.locator("#design-filter").selectOption("Observational");
  await expect(page.getByText("No studies match these choices.")).toBeVisible();
  await page.getByRole("button", { name: "Show all three studies" }).click();
  await expect(page.locator(".study-card")).toHaveCount(3);
  await page
    .getByRole("button", { name: "O Operationalization", exact: true })
    .click();
  await expect(page.locator(".dimension")).toHaveCount(3);
  await page.locator("[data-source]").first().click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.locator(".source-location").first()).toHaveAttribute(
    "href",
    /PMC1626370/,
  );
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.locator(".skip-link").focus();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
  await expect(page.locator(".dimension")).toHaveCount(3);
  expect(errors).toEqual([]);
});
test("study charts show correct transformations and provenance", async ({
  page,
}) => {
  await page.goto("/#explore?study=drake");
  await page
    .getByRole("button", {
      name: "8 individuals every 2 days: 4.00 individuals per day",
      exact: true,
    })
    .click();
  await expect(page.locator("#schedule-detail")).toContainText(
    "4 individuals/day",
  );
  await page.goto("/#explore?study=korsu");
  await expect(page.locator("#stocking-readout")).toContainText("48.4%");
  await expect(page.locator("#stocking-readout")).toContainText(
    "not a demonstrated minimum",
  );
  await page.locator("#release-count").fill("6");
  await expect(page.locator("#release-output")).toHaveText("403");
  await page.goto("/#explore?study=acosta");
  await page.getByRole("button", { name: /Low 64 cells/ }).click();
  await expect(page.locator("#dose-result")).toContainText(
    "not a measurement of exact zero",
  );
  await page.locator("#dimension-filter").selectOption("E");
  await page.locator("#evidence-filter").selectOption("neutral");
  await expect(page.locator(".record")).toHaveCount(1);
});
test("interpretation lenses and all public internal links resolve", async ({
  page,
  request,
}) => {
  await page.goto("/#interpret");
  await page
    .getByRole("button", { name: "Different measurements", exact: true })
    .click();
  await expect(page.locator(".interpret-detail h2")).toContainText(
    "Rate, cumulative total and density",
  );
  await page
    .getByRole("button", {
      name: "Different inferential strength",
      exact: true,
    })
    .click();
  await expect(page.locator(".interpret-text")).toContainText("association");
  for (const path of [
    "/data/studies.json",
    "/data/hi-knowledge-crosswalk.json",
    "/docs/methodology.pdf",
    "/docs/paper-selection.md",
  ])
    expect((await request.get(path)).ok(), path).toBeTruthy();
});
test("desktop and mobile views have no horizontal overflow or serious accessibility violations", async ({
  page,
}) => {
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 950 });
    for (const route of [
      "compare",
      "explore?study=drake",
      "explore?study=korsu",
      "explore?study=acosta",
      "interpret",
    ]) {
      await page.goto("/#" + route);
      await expect(page.locator("main h1")).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
        `${width} ${route} overflow`,
      ).toBeTruthy();
      const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
        .analyze();
      expect(
        results.violations.filter((v) =>
          ["critical", "serious"].includes(v.impact),
        ),
        `${width} ${route} axe`,
      ).toEqual([]);
    }
  }
});
