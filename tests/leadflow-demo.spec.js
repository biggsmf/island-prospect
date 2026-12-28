const { test, expect } = require('@playwright/test');

test('AIM LeadFlow enquiry lifecycle, persistence, message draft, exports and offline shell', async ({ page, context }) => {
  page.on('dialog', dialog => dialog.accept());
  await page.goto('/leadflow-demo/');
  await expect(page.locator('#statTotal')).toHaveText('6');
  await expect(page.locator('#statNew')).toHaveText('1');
  await expect(page.locator('#statWon')).toHaveText('1');

  await page.locator('[data-view="leads"]').click();
  await page.locator('#addLead').click();
  await page.locator('#leadName').fill('Sam Example');
  await page.locator('#leadPhone').fill('555-0199');
  await page.locator('#leadCompany').fill('Demo Repair Shop');
  await page.locator('#leadStage').selectOption('New');
  await page.locator('#leadFollowup').fill(new Date(Date.now() + 86400000).toISOString().slice(0, 10));
  await page.locator('#leadForm button[type="submit"]').click();

  const card = page.locator('.lead-card').filter({ hasText: 'Sam Example' });
  await expect(card).toBeVisible();
  await expect(page.locator('#leadCount')).toContainText('7 of 7');

  await page.reload();
  await expect(page.locator('#statTotal')).toHaveText('7');
  await page.locator('[data-view="leads"]').click();
  const persistedCard = page.locator('.lead-card').filter({ hasText: 'Sam Example' });
  await expect(persistedCard).toBeVisible();

  await persistedCard.locator('[data-action="message"]').click();
  await expect(page.locator('#messageDialog')).toBeVisible();
  await expect(page.locator('#messageText')).toHaveValue(/Hi Sam/);
  await page.locator('#closeMessage').click();

  await persistedCard.locator('[data-action="stage"]').click();
  await expect(persistedCard).toContainText('Contacted');

  const jsonDownload = page.waitForEvent('download');
  await page.locator('#exportButton').click();
  expect((await jsonDownload).suggestedFilename()).toBe('aim-leadflow-backup.json');

  const csvDownload = page.waitForEvent('download');
  await page.locator('#csvButton').click();
  expect((await csvDownload).suggestedFilename()).toBe('aim-leadflow-enquiries.csv');

  await page.locator('[data-view="followups"]').click();
  await expect(page.locator('#followupList')).toContainText('Sam Example');

  await page.locator('[data-view="leads"]').click();
  const deleteCard = page.locator('.lead-card').filter({ hasText: 'Sam Example' });
  await deleteCard.locator('[data-action="delete"]').click();
  await expect(page.locator('#statTotal')).toHaveText('6');

  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('#statTotal')).toHaveText('6');
});