const { test } = require('@playwright/test');
const { ChallengePage } = require('../pages/challengePage');

test('delayed button flow', async ({ page }) => {
  const challengePage = await ChallengePage.open(page);

  await challengePage.openTimingTab();
  await challengePage.startDelayedProcess();
  await challengePage.confirmDelayedFlow();
});
