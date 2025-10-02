const { CONFIG } = require("../config");
const {
  humanMouseMove,
  humanScroll,
  humanPause,
} = require("../human/behavior");

async function waitForAndFill(page, selector, value, opts = {}) {
  const { timeout = CONFIG.timeout, type = false } = opts;
  await page.waitForSelector(selector, { timeout });
  if (type) {
    if (CONFIG.humanize) {
      const { humanType } = require("../human/behavior");
      await humanType(page, selector, value);
    } else {
      await page.type(selector, value, { delay: 50 });
    }
  } else {
    await page.fill(selector, value);
  }
}

async function runFormFlow(context, page) {
  await page.goto(CONFIG.url, {
    waitUntil: "domcontentloaded",
    timeout: 30000,
  });

  if (CONFIG.humanize) {
    await humanMouseMove(page);
    // await humanScroll(page);
    await humanPause();
  }

  // Sample: open CTA that spawns a new page
  // const btn = page
  //   .locator('a#action-oc9501[aria-label="Create free account on Outlook"]')
  //   .first();

  // await btn.scrollIntoViewIfNeeded();
  // await btn.waitFor({ state: "visible", timeout: 15000 });

  // const [newPage] = await Promise.all([
  //   context.waitForEvent("page"),
  //   btn.click(),
  // ]);

  // await newPage.waitForLoadState("domcontentloaded");
  // console.log("Đã mở tab tạo account");

  // // Continue the flow on the existing page per original code
  await waitForAndFill(page, CONFIG.SELECTOR_EMAIL_INPUT, CONFIG.emailValue, {
    type: true,
  });

  if (CONFIG.humanize) {
    await humanMouseMove(page);
    await humanPause();
  }

  await page.click("#domainDropdownId").catch(() => {});
  await page.click("text=@hotmail.com").catch(() => {});

  await Promise.all([
    page
      .waitForResponse((resp) => resp.status() < 400, { timeout: 10000 })
      .catch(() => {}),
    page.click(CONFIG.SELECTOR_NEXT_BUTTON_1).catch(() => {}),
  ]);

  if (CONFIG.humanize) await humanPause();

  await page.waitForSelector(CONFIG.SELECTOR_PASSWORD_INPUT, {
    timeout: CONFIG.timeout,
  });
  await waitForAndFill(
    page,
    CONFIG.SELECTOR_PASSWORD_INPUT,
    CONFIG.passwordValue,
    { type: true }
  );

  if (CONFIG.humanize) {
    await humanMouseMove(page);
    await humanPause();
  }

  await Promise.all([
    page
      .waitForNavigation({ waitUntil: "networkidle", timeout: 15000 })
      .catch(() => {}),
    page.click(CONFIG.SELECTOR_NEXT_BUTTON_2).catch(() => {}),
  ]);

  // Birth section
  try {
    await page.locator("#BirthMonthDropdown").click({ timeout: 3000 });
  } catch {
    await page
      .locator("#BirthMonthDropdown .fui-Dropdown__expandIcon")
      .click({ timeout: 3000 })
      .catch(() => {});
  }
  await page
    .locator('[role="option"]:has-text("May")')
    .first()
    .click({ timeout: 5000 })
    .catch(() => page.click("text=May").catch(() => {}));

  await page.click("[name='BirthDay']").catch(() => {});
  await page
    .locator('[role="option"]:has-text("15")')
    .first()
    .click()
    .catch(() => {});

  await page.fill("[name='BirthYear']", "1995").catch(() => {});

  if (CONFIG.humanize) {
    await humanScroll(page);
    await humanPause();
  }

  await page.click(CONFIG.SELECTOR_NEXT_BUTTON_3).catch(() => {});

  await page.fill("[name='firstNameInput']", "Huy").catch(() => {});
  await page.fill("[name='lastNameInput']", "Tran").catch(() => {});
  await page.click(CONFIG.SELECTOR_NEXT_BUTTON_4).catch(() => {});

  if (CONFIG.humanize) {
    await humanMouseMove(page);
    await humanPause();
  }
}

module.exports = { runFormFlow };
