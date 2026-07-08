const { test } = require('@playwright/test');
const { ChallengePage } = require('../pages/challengePage');

test('lazy list loads and exposes expected statuses', async ({ page }) => {
  const challengePage = await ChallengePage.open(page);

  await challengePage.openTimingTab();
  await challengePage.loadItemsThreeTimes();
});
