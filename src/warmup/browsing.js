const { CONFIG } = require("../config");
const { randomInt, sleep } = require("../utils/time");
const { humanMouseMove, humanScroll } = require("../human/behavior");

async function warmupBrowsing(
  page,
  urls,
  minMs = CONFIG.warmupBrowseMinMs,
  maxMs = CONFIG.warmupBrowseMaxMs
) {
  if (!urls || urls.length === 0) return;
  for (const url of urls) {
    await page
      .goto(url, { waitUntil: "domcontentloaded", timeout: 30000 })
      .catch(() => {});
    const spendMs = randomInt(minMs, maxMs);
    const start = Date.now();
    while (Date.now() - start < spendMs) {
      await humanMouseMove(page);
      await humanScroll(page);
      await sleep(randomInt(300, 900));
    }
  }
}

module.exports = { warmupBrowsing };
