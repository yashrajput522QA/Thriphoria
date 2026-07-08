const { test } = require('@playwright/test');
const { ChallengePage } = require('../pages/challengePage');

test('dynamic id flow selects Beta without relying on ids', async ({ page }) => {
  const challengePage = await ChallengePage.open(page);

  await challengePage.selectBeta();
});
