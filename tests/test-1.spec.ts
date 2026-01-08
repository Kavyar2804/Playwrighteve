import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.amazon.in/');
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).click();
  await page.getByRole('searchbox', { name: 'Search Amazon.in' }).fill('iphone ');
  await page.getByRole('button', { name: 'iphone 17pro max' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'iPhone 17 Pro Max 512 GB: 17.42 cm (6.9″) Display with Promotion, A19 Pro Chip, Best Battery Life in Any iPhone Ever, Pro Fusion Camera System, Center Stage Front Camera; Cosmic Orange', exact: true }).click();
  const page1 = await page1Promise;
  await page1.locator('div:nth-child(2) > .a-checkbox').click();
  await page1.locator('#sw-gtc').getByRole('link', { name: 'Go to Cart' }).click();
  await page1.getByRole('button', { name: 'Proceed to Buy Buy Amazon' }).click();
  await page1.getByRole('button', { name: 'Proceed to Buy Buy Amazon' }).click();
});