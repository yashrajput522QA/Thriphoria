const { test } = require('@playwright/test');
const { ChallengePage } = require('../pages/challengePage');

test('conditional login flow switches between admin and standard panels', async ({ page }) => {
  const challengePage = await ChallengePage.open(page);

  await challengePage.loginAsAdminAndVerify();
  await challengePage.logoutAndLoginAsStandard();
});
