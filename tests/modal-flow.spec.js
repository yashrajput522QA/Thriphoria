const { test } = require('@playwright/test');
const { ChallengePage } = require('../pages/challengePage');

test('modal confirmation flow closes nested dialogs and reports confirmation', async ({ page }) => {
  const challengePage = await ChallengePage.open(page);

  await challengePage.confirmModalFlow();
});
