import { expect, test } from "@playwright/test";

test("renders English and toggles to Spanish without Docker", async ({
  page,
}) => {
  await page.goto("/");

  await expect(page.getByTestId("status-badge")).toHaveText(
    "Under Development",
  );
  await expect(page.getByTestId("status-title")).toHaveText(
    "Foundation Workspace",
  );

  await page.getByTestId("language-toggle").click();

  await expect(page.getByTestId("status-badge")).toHaveText("En desarrollo");
  await expect(page.getByTestId("status-title")).toHaveText(
    "Base del espacio de trabajo",
  );

  await page.getByTestId("language-toggle").click();

  await expect(page.getByTestId("status-badge")).toHaveText(
    "Under Development",
  );
});
