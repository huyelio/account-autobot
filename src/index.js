const { launchBrowser } = require("./browser/setup");
const { CONFIG } = require("./config");
const { warmupBrowsing } = require("./warmup/browsing");
const { runFormFlow } = require("./flow/formFlow");

(async () => {
  const { browser, context, page } = await launchBrowser();
  try {
    await warmupBrowsing(page, CONFIG.warmupUrls).catch(() => {});
    await runFormFlow(context, page);

    await page.waitForTimeout(60000);
    const errorVisible = await page.$(CONFIG.SELECTOR_ERROR_MESSAGE);
    if (errorVisible) {
      const errText = await errorVisible.innerText();
      console.error("Form reported error:", errText);
      await page.screenshot({ path: "error_screenshot.png" });
    } else {
      console.log(
        "Multi-step form submitted (or reached next stage) successfully."
      );
      await page.screenshot({ path: "success_screenshot.png" });
    }

    const cookies = await context.cookies();
    const fs = require("fs");
    fs.writeFileSync("cookies.json", JSON.stringify(cookies, null, 2));
    console.log("Saved cookies to cookies.json");
  } catch (err) {
    console.error("Auto-fill failed:", err);
    try {
      await page.screenshot({ path: "exception_screenshot.png" });
    } catch {}
  } finally {
    await browser.close();
  }
})();
