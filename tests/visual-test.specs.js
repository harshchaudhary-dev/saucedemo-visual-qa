const { test, expect } = require('@playwright/test');
const { percySnapshot } = require('@percy/playwright');

test('Visual test for SauceDemo Login Page', async({ page }) => {

  await page.goto('https://www.saucedemo.com/');

  await percySnapshot(page, 'Login Page - Base state');

  await page.locator('#user-name').fill('standard_user');
  await page.locator('#password').fill('secret_sauce');
  await page.locator('#login-button').click();


  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  await percySnapshot(page, 'Inventory Page');
});
