const { expect } = require('@playwright/test');

class ChallengePage {
  constructor(page, frame) {
    this.page = page;
    this.frame = frame;
  }

  static async open(page) {
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');

    const deadline = Date.now() + 20000;
    let appFrame;

    while (Date.now() < deadline) {
      for (const frame of page.frames()) {
        const heading = await frame.locator('h1').first().innerText().catch(() => '');
        const bodyText = await frame.locator('body').innerText().catch(() => '');
        if (heading.includes('Playwright Automation Challenge') || bodyText.includes('Playwright Automation Challenge')) {
          appFrame = frame;
          break;
        }
      }

      if (appFrame) {
        break;
      }

      await page.waitForLoadState('networkidle').catch(() => undefined);
    }

    if (!appFrame) {
      throw new Error('Challenge app frame not found');
    }

    await expect(appFrame.locator('body')).toBeVisible();
    return new ChallengePage(page, appFrame);
  }

  async openTimingTab() {
    await this.frame.getByRole('button', { name: /timing challenges/i }).click();
  }

  async startDelayedProcess() {
    await this.frame.getByRole('button', { name: /start process/i }).click();
  }

  async confirmDelayedFlow() {
    const confirmButton = this.frame.getByRole('button', { name: /confirm action/i });
    await expect(confirmButton).toBeEnabled({ timeout: 10000 });
    await confirmButton.click();
    await expect(this.frame.getByText(/success|confirmed|done/i).first()).toBeVisible({ timeout: 10000 });
  }

  async loadItemsThreeTimes() {
    const loadMore = this.frame.getByRole('button', { name: /load more items/i });
    const items = this.frame.locator('li, [role="listitem"], [data-testid*="item"]');

    for (let index = 0; index < 3; index += 1) {
      await loadMore.click();
      await expect(items).toHaveCount((index + 1) * 5, { timeout: 10000 });
    }

    await expect(items).toHaveCount(15);
    await expect(this.frame.getByText(/active/i).first()).toBeVisible();
    await expect(this.frame.getByText(/pending/i).first()).toBeVisible();
  }

  async selectBeta() {
    await this.frame.getByRole('button', { name: /flaky selectors/i }).click();
    await this.frame.getByRole('button', { name: /regenerate all ids/i }).click();

    const select = this.frame.locator('select').first();
    if (await select.count()) {
      await select.selectOption('beta');
      await expect(select).toHaveValue('beta');
      return;
    }

    const betaOption = this.frame.locator('button, [role="option"], li, div').filter({ hasText: /^Beta$/i }).first();
    await betaOption.click();

    const selectedState = this.frame.locator('[aria-selected="true"], [data-selected="true"], .selected');
    if (await selectedState.count()) {
      await expect(selectedState.filter({ hasText: /beta/i })).toBeVisible();
    } else {
      await expect(this.frame.getByText(/^Beta$/i).first()).toBeVisible();
    }
  }

  async loginAsAdminAndVerify() {
    await this.frame.getByRole('button', { name: /flaky selectors/i }).click();
    await this.frame.getByRole('button', { name: /admin user/i }).click();

    await expect(this.frame.getByText(/admin panel/i).first()).toBeVisible({ timeout: 10000 });
    await expect(this.frame.getByText(/standard panel/i).first()).not.toBeVisible();
  }

  async logoutAndLoginAsStandard() {
    await this.frame.getByRole('button', { name: /logout/i }).click();
    await this.frame.getByRole('button', { name: /standard user/i }).click();

    await expect(this.frame.getByText(/standard panel/i).first()).toBeVisible({ timeout: 10000 });
    await expect(this.frame.getByText(/admin panel/i).first()).not.toBeVisible();
  }

  async confirmModalFlow() {
    await this.frame.getByRole('button', { name: /responsive/i }).click();
    await this.frame.getByRole('button', { name: /open modal/i }).click();

    const firstDialog = this.frame.locator('[role="dialog"]').filter({ hasText: /show details/i }).first();
    await expect(firstDialog).toBeVisible({ timeout: 10000 });

    await this.frame.getByRole('button', { name: /show details/i }).click();

    const secondDialog = this.frame.locator('[role="dialog"]').filter({ hasText: /confirm/i }).first();
    await expect(secondDialog).toBeVisible({ timeout: 10000 });

    await this.frame.getByRole('button', { name: /confirm/i }).click();

    await expect(this.frame.getByText(/confirmed/i).first()).toBeVisible({ timeout: 10000 });
    const dialogs = this.frame.locator('[role="dialog"]');
    await expect(dialogs.first()).not.toBeVisible({ timeout: 10000 });
    await expect(dialogs.last()).not.toBeVisible({ timeout: 10000 });
  }
}

module.exports = { ChallengePage };
