import { test, expect } from '@playwright/test';

test('Strona główna ma tytuł', async ({ page }) => {
  await page.goto('https://muzeum.szczecin.pl/');
  await expect(page).toHaveTitle(/Muzeum Narodowe w Szczecinie/);
});