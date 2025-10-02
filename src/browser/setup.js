const { chromium } = require("playwright");
const { CONFIG } = require("../config");

async function launchBrowser() {
  const launchOptions = {
    headless: CONFIG.headless,
    slowMo: CONFIG.slowMo,
  };

  if (CONFIG.proxy && CONFIG.proxy.server) {
    launchOptions.proxy = {
      server: CONFIG.proxy.server,
      username: CONFIG.proxy.username || undefined,
      password: CONFIG.proxy.password || undefined,
    };
    console.log("Using proxy:", launchOptions.proxy.server);
  } else {
    console.log("No proxy configured - launching direct browser.");
  }

  const browser = await chromium.launch(launchOptions);
  const context = await browser.newContext({
    userAgent: CONFIG.userAgent,
    viewport: { width: 1280, height: 800 },
  });
  const page = await context.newPage();

  return { browser, context, page };
}

module.exports = { launchBrowser };
