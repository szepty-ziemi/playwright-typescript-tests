import { test, expect } from '@playwright/test';

test('Test strony MNS - Sprawdzenie strony z siedzibami', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });

  await page.goto('https://muzeum.szczecin.pl/');
  await expect(page).toHaveTitle(/Muzeum Narodowe w Szczecinie/);

  const oMuzeum = page.locator('.item-165 span.dropdown-toggle');
  await oMuzeum.click();

  const siedzibyLink = page.locator('.item-215 a.nav-link');
  await expect(siedzibyLink).toBeVisible();
  await siedzibyLink.click();

  await expect(page).toHaveURL(/siedziby/);

});