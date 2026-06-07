import { test, expect } from '@playwright/test';
import { PlaywrightHomePage } from '../pages/PlaywrightHomePage';
import { DocsPage } from '../pages/DocsPage';

test('has title', async ({ page }) => {
  const homePage = new PlaywrightHomePage(page);
  await homePage.goto();

  await expect(page).toHaveTitle(/Playwright/);
});

test('get started link', async ({ page }) => {
  const homePage = new PlaywrightHomePage(page);
  const docsPage = new DocsPage(page);

  await homePage.goto();
  await homePage.clickGetStarted();

  await expect(docsPage.installationHeading).toBeVisible();
});
