const { CONFIG } = require("../config");
const { randomInt, sleep } = require("../utils/time");

async function humanPause(
  minMs = CONFIG.waitBetweenStepsMinMs,
  maxMs = CONFIG.waitBetweenStepsMaxMs
) {
  if (!CONFIG.randomWaitBetweenSteps) return;
  const pause = randomInt(minMs, maxMs);
  await sleep(pause);
}

async function humanType(
  page,
  selector,
  value,
  minDelayMs = CONFIG.typeDelayMinMs,
  maxDelayMs = CONFIG.typeDelayMaxMs
) {
  const delay = randomInt(minDelayMs, maxDelayMs);
  await page.type(selector, value, { delay });
}

async function humanMouseMove(page) {
  if (!CONFIG.enableMouseMove) return;
  const viewport = (page.viewportSize && page.viewportSize()) || {
    width: 1280,
    height: 800,
  };
  const steps = randomInt(3, 10);
  const startX = randomInt(10, viewport.width - 10);
  const startY = randomInt(10, viewport.height - 10);
  await page.mouse.move(startX, startY);
  for (let i = 0; i < steps; i++) {
    const x = randomInt(10, viewport.width - 10);
    const y = randomInt(10, viewport.height - 10);
    await page.mouse.move(x, y, { steps: randomInt(2, 6) });
    await sleep(randomInt(40, 140));
  }
}

async function humanScroll(page) {
  if (!CONFIG.enableScroll) return;
  const iterations = randomInt(1, 3);
  for (let i = 0; i < iterations; i++) {
    const deltaY = randomInt(100, 600);
    await page.mouse.wheel(0, deltaY);
    await sleep(randomInt(120, 400));
  }
}

module.exports = { humanPause, humanType, humanMouseMove, humanScroll };
