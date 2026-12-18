import { expect, test } from "@playwright/test";

test("renders English, synchronizes html lang, and toggles to Spanish via keyboard and click", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByTestId("status-badge")).toHaveText(
    "Under Development",
  );
  await expect(page.getByTestId("status-title")).toHaveText(
    "Foundation Workspace",
  );

  const toggleButton = page.getByRole("button", {
    name: "Switch language to Spanish",
  });
  await expect(toggleButton).toBeVisible();
  await toggleButton.click();

  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByTestId("status-badge")).toHaveText("En desarrollo");
  await expect(page.getByTestId("status-title")).toHaveText(
    "Base del espacio de trabajo",
  );

  const restoreButton = page.getByRole("button", {
    name: "Cambiar idioma a inglés",
  });
  await expect(restoreButton).toBeVisible();
  await restoreButton.focus();
  await restoreButton.press("Enter");

  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByTestId("status-badge")).toHaveText(
    "Under Development",
  );
});
