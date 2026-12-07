import { test, expect } from "@playwright/test";

test("French home renders hero, switches to English, and navigates to Contact", async ({
  page,
}) => {
  await page.goto("/fr");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "La paie maîtrisée."
  );

  // Switch language to EN
  await page.getByRole("button", { name: "en", exact: true }).first().click();
  await expect(page).toHaveURL(/\/en/);
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Payroll Mastered."
  );

  // Navigate to Contact page
  await page.getByRole("link", { name: /Book a Consultation/i }).first().click();
  await expect(page).toHaveURL(/\/en\/contact/);
  await expect(page.getByLabel(/Full Name/i)).toBeVisible();
});
